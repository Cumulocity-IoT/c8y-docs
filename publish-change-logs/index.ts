import { readdir, readFile} from "fs/promises";
import path, { join, sep, basename } from "path";
import { stringify as matterStringify, read as matterRead } from "gray-matter";
import { format } from 'date-fns';
import matter from "gray-matter";
import { valid, gte, eq} from "semver";
import { brotliCompressSync } from "zlib";

const relativePathToChangeLogs = "../content/change-logs";
const changeLogCategoryId = 22;
const changeLogCategorySlug = "cumulocity-change-log";
const toBeCreated = new Map<string, matter.GrayMatterFile<string>>();
const toBeUpdated = new Map<string, (string | number)[]>();
const toBeDeleted = new Map<string, number>();
const requestDelay = 2000;
const maxRetries = 5;
const retryBaseDelay = 5000;
let failures = 0;
// Set when a change log file could not be read: its title is unknown, so its topic must not be deleted
let incompleteInput = false;
const summary = { create: 0, update: 0, delete: 0 };
let requestsSent = 0;
const maxRequests = 0;
const categoryMap = {
  "analytics": 23,
  "application enablement & solutions": 24,
  "device management & connectivity": 25,
  "device management": 25,
  "device connectivity": 25,
  "platform services": 26,
  //"edge": 27
}

// Credentials come from the environment (preferred, keeps secrets out of the process list) or from arguments
const cliArgs = process.argv.slice(2);
// Dry run: read from Discourse and report what would be created, updated or deleted, but write nothing
const dryRun = cliArgs.includes("--dry-run") || /^(1|true)$/i.test(process.env.DRY_RUN ?? "");
const [argURL, argApiKey, argUser, argDeployments] = cliArgs.filter(arg => arg !== "--dry-run");
const discourseURL = process.env.DISCOURSE_URL ?? argURL;
const discourseApiKey = process.env.DISCOURSE_API_KEY ?? argApiKey;
const discourseUser = process.env.DISCOURSE_API_USER ?? argUser;
const deploymentJSON = process.env.DEPLOYMENTS_JSON ?? argDeployments;
if (!discourseURL || !discourseApiKey || !discourseUser) {
  console.error("Usage: node index.ts [--dry-run] <discourseURL> <discourseApiKey> <discourseUser> [deployments.json] (or set DISCOURSE_URL, DISCOURSE_API_KEY, DISCOURSE_API_USER, DEPLOYMENTS_JSON, DRY_RUN)");
  process.exit(1);
}
let deploymentObj: Record<string, any> = {};

//console.log(discourseURL, discourseApiKey, discourseUser)

main();

async function main() {
  if(dryRun) console.log("DRY RUN: no changes will be written to Discourse.");
  if(deploymentJSON) {
    deploymentObj = await readJsonFile(deploymentJSON);
  }
  await processFiles();
  if(dryRun) console.log(`DRY RUN summary: ${summary.create} to create, ${summary.update} to update, ${summary.delete} to delete.`);
  if(failures > 0) {
    console.error(`Finished with ${failures} failure(s).`);
    process.exitCode = 1;
  }
}

/**
 * fetch with retries for transient errors (network errors, HTTP 5xx and 429).
 * Only use for idempotent requests (GET, PUT, DELETE).
 */
async function fetchWithRetry(url: string, init: RequestInit, retries = maxRetries): Promise<Response> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) {
      const wait = retryBaseDelay * 2 ** (attempt - 1);
      console.log(`Retrying in ${wait} ms (attempt ${attempt}/${retries}) for ${init.method ?? "GET"} ${url} ...`);
      await delay(wait);
    }
    try {
      const res = await fetch(url, init);
      requestsSent++;
      if (res.status >= 500 || res.status === 429) {
        lastError = new Error(`${res.status} ${res.statusText}`);
        continue;
      }
      return res;
    } catch (error) {
      requestsSent++;
      lastError = error;
    }
  }
  throw lastError instanceof Error ? lastError : new Error(String(lastError));
}

async function readJsonFile(path:string) {
  const file = await readFile(path, "utf8");
  return JSON.parse(file);
}

async function createNewChangeLog(raw: string, title: string, category: number, tags: string[]) {
  console.log("Creating article with title "+title+" ...");
  console.log("Tags: "+tags);
  if(dryRun) {
    summary.create++;
    console.log("[dry-run] Would create article with title "+title+" in category "+category);
    return;
  }
  let body = {
    title: title,
    category: category,
    raw: raw,
    tags: tags
  }
  let res: Response;
  try {
    res = await fetch(`${discourseURL}/posts.json`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
    body: JSON.stringify(body)
  });
  } catch (error) {
    failures++;
    console.log("Error on creating article with title: "+title + ", Error: "+ error);
    return;
  }
  requestsSent++;
  if (!res.ok) {
    failures++;
    console.log("Error on creating article with title: "+title + ", Error: "+ res.status + " " + res.statusText);
    console.log(await res.text());
  } else 
    return await res.json();
}

async function getDiscourseChangeLogs():Promise<any> {
  const topics = [];
  let url = `${discourseURL}/c/${changeLogCategorySlug}/${changeLogCategoryId}.json`;
  const res = await fetchWithRetry(url, {
    method: "GET",
    headers: {
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
  });
  if(requestDelay > 0) await delay(requestDelay);
  if (!res.ok) {
    throw new Error(`Failed to retrieve topics: ${res.status} ${res.statusText}`);
  }
  let response = await res.json();
  topics.push(response.topic_list.topics);
  while(response.topic_list.more_topics_url) {
    console.log("Found more pages of topics: Retrieving "+ response.topic_list.more_topics_url +" ...")
    let moreTopics = await fetchWithRetry(discourseURL + response.topic_list.more_topics_url, {
      method: "GET",
      headers: {
        'Accept': 'application/json',
        'Api-Key': discourseApiKey,
        'Api-Username': discourseUser
      },
    });
    if(requestDelay > 0) await delay(requestDelay);
    if (!moreTopics.ok) {
      throw new Error(`Failed to retrieve ${response.topic_list.more_topics_url}: ${moreTopics.status} ${moreTopics.statusText}`);
    }
    response = await moreTopics.json();
    topics.push(response.topic_list.topics);
  }
  

  return topics.flat();
}

async function deleteDiscourseChangeLog(id: number):Promise<any> {
  if(dryRun) {
    summary.delete++;
    console.log("[dry-run] Would delete topic "+id);
    return;
  }
  const res = await fetchWithRetry(`${discourseURL}/t/${id}.json`, {
    method: "DELETE",
    headers: {
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }
  return await res;
}

async function updateDiscourseChangeLog(id: number, raw: string):Promise<any> {
  if(dryRun) {
    summary.update++;
    console.log("[dry-run] Would update post "+id);
    return;
  }
  let body = {
    raw: raw
  }
  const res = await fetchWithRetry(`${discourseURL}/posts/${id}.json`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }
  return await res.json();
}

async function updateTags(id: number, title: string, tags: string[]):Promise<any> {
  if(dryRun) {
    console.log("[dry-run] Would update tags of topic "+id+": "+tags);
    return;
  }
  let body = {
    title: title,
    tags: tags
  }
  const res = await fetchWithRetry(`${discourseURL}/t/-/${id}.json`, {
    method: "PUT",
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }
  return await res.json();
}

async function getDiscourseChangeLog(id: number):Promise<any> {
  const res = await fetchWithRetry(`${discourseURL}/t/${id}.json?include_raw=true`, {
    method: "GET",
    headers: {
      'Accept': 'application/json',
      'Api-Key': discourseApiKey,
      'Api-Username': discourseUser
    },
  });
  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText}`);
  }
  return await res.json();
}

function delay(ms: number) {
  return new Promise( resolve => setTimeout(resolve, ms) );
}

async function getMatterForFiles(files: string[]) : Promise<matter.GrayMatterFile<string>[]> {
  let filesList: matter.GrayMatterFile<string>[] = [];
  for(const filePath of files) {
    const pathToFile = join(relativePathToChangeLogs, filePath);
    try {
      filesList.push(await matterRead(pathToFile));
    } catch(error) {
      failures++;
      incompleteInput = true;
      console.warn("Skipping unreadable change log file "+filePath+": "+error);
    }
  }
  return filesList;
}



async function processFiles() {
  try {
  const files = await readdir(relativePathToChangeLogs, {
    recursive: true,
    encoding: "utf-8",
  });
  const changeLogMarkdownFiles = files.filter(
    (file) => file.endsWith(".md") || file.endsWith(".MD")
  );
  console.log("Reading and sorting change log files...");
  let sortedFileContent = await getMatterForFiles(changeLogMarkdownFiles);
  //console.log("Change log files sorted by date: ", sortedFileContent);
  console.log("Retreaving Tech Community Change logs ...");
  const existingTopics = await getDiscourseChangeLogs();
  //Checking existing change log topics
  //Titles of all valid change log files (computed once)
  const filesByTitle = new Map<string, matter.GrayMatterFile<string>>();
  for(const matterResult of sortedFileContent) {
    const fileTitle = await processFile(matterResult);
    if(!fileTitle) continue;
    if(filesByTitle.has(fileTitle))
      console.warn("Duplicate change log title, only the last file is published: "+fileTitle);
    filesByTitle.set(fileTitle, matterResult);
  }
  for(const [fileTitle, matterResult] of filesByTitle) {
    //Valid change log file - create unless a topic with this title exists
    toBeCreated.set(fileTitle, matterResult);
  }
  for (const changeLogTopic of existingTopics) {
    const articleTitle = changeLogTopic.title;
    const matterResult = filesByTitle.get(articleTitle);
    if(matterResult) {
      //Article already exists - no new creation, but check if an update is needed
      toBeCreated.delete(articleTitle);
      toBeUpdated.set(articleTitle, [changeLogTopic.id, matterResult]);
    } else if(!articleTitle.startsWith("About")) {
      //No matching change log file anymore
      toBeDeleted.set(articleTitle, changeLogTopic.id);
    }
  }
  var toBeCreatedSorted = new Map([...toBeCreated.entries()].sort((a, b) => Date.parse(a[0].split(" - ")[0]) - Date.parse(b[0].split(" - ")[0])));
  //Create new articles
  for (const title of toBeCreatedSorted.keys()) {
      if(maxRequests > 0 && requestsSent >= maxRequests) break;
      const matterResult = toBeCreated.get(title);
      if (matterResult) {
        let rawAndTags = await getRawAndTagsFromFile(matterResult);
        try {
          await createNewChangeLog(rawAndTags.raw, title, rawAndTags.category, rawAndTags.tags);
        } catch(error) {
          failures++;
          console.log("Error on creating article with title: "+title + ", Error: "+ error);
        }
        if(requestDelay > 0) await delay(requestDelay);
      }
  }
  //Delete old articles
  if(incompleteInput && toBeDeleted.size > 0) {
    // The topic of an unreadable file would look "orphaned", so deleting is unsafe. Creating and updating is still fine.
    console.warn("Skipping deletion of "+toBeDeleted.size+" topic(s) because at least one change log file could not be read.");
    toBeDeleted.clear();
  }
  for(const title of toBeDeleted.keys()) {
    if(maxRequests > 0 && requestsSent >= maxRequests) break;
    let id = toBeDeleted.get(title) as number;
    console.log("Deleting article with title "+title+" and id: "+id);
    try {
      await deleteDiscourseChangeLog(id);
      if(requestDelay > 0) await delay(requestDelay);
    } catch(error) {
        failures++;
        console.log("Error on deleting article:"+ error);
    }
  }

  //Update existing articles
  for(const title of toBeUpdated.keys()) {
    if(maxRequests > 0 && requestsSent >= maxRequests) break;
    let fileIdArray = toBeUpdated.get(title) as (matter.GrayMatterFile<string> | number)[];
    let id:number = fileIdArray[0] as number;
    let matterResult = fileIdArray[1] as matter.GrayMatterFile<string>;
    //let pathToFile:string = fileIdArray[1] as string;
    let existingChangeLog = await getDiscourseChangeLog(id);
    if(requestDelay > 0) await delay(requestDelay);
    //let slug = existingChangeLog.slug;
    let posts = existingChangeLog.post_stream.posts;

    if (posts.length > 0) {
      if(maxRequests > 0 && requestsSent >= maxRequests) break;
      const articleContent:string = posts[0].raw;
      const postId = posts[0].id;
      const fileContent = await getRawAndTagsFromFile(matterResult);
      let fileContentRaw = fileContent.raw;
      if(articleContent.trim().replace(/\s/g, "") === fileContent.raw.trim().replace(/\s/g, "")) {
        //No update needed- ignore
        console.log("No update needed for article with title "+title+" and id: "+id);
      } else {
        if(articleContent.includes("upload://") && fileContent.raw.includes("![")) {
          let uploadLines = findLinesInString("upload://", articleContent);
          let imageLines = findLinesInString("![", fileContent.raw);
          if(uploadLines.length === imageLines.length) {
            for(let i = 0; i < uploadLines.length; i++) {
             fileContentRaw = fileContentRaw.replace(imageLines[i], uploadLines[i]);
            }
          }

          if(fileContentRaw.trim().replace(/\s/g, "") === articleContent.trim().replace(/\s/g, "")) {
            //No update needed- ignore
            console.log("No update needed for article with title "+title+" and id: "+id);
            continue;
          }
        }
        //Update article
        console.log("Updating article with title "+title+" and id: "+id);
        try {
          await updateDiscourseChangeLog(postId, fileContentRaw);
          if(requestDelay > 0) await delay(requestDelay);
          await updateTags(id, title, fileContent.tags );
          if(requestDelay > 0) await delay(requestDelay);
        } catch(error) {
          failures++;
          console.log("Error on updating article with title "+title+" and id: "+id+", Error: "+error);
        }
      }
    }

  }
  } catch(error) {
    // Abort: continuing with an incomplete topic list could create duplicates or delete valid topics
    failures++;
    console.log("Error during processing: "+error);
  }
}



async function processFile(matterResult: matter.GrayMatterFile<string>) {
  const { data, content, orig } = matterResult;
  let date = data.date;
  if(!date || !data.title) {
    //console.warn("No date in change-log file: ", filePath, "Skipping..");
    return "";
  }
  //if (!data.version || (data.version && data.version === "''")) {
    //console.warn("No version set in: ", filePath, "Skipping..");
  //  return "";
  //}
  if(!content) {
    //console.warn("No content set in: ", filePath, "Skipping..");
    return "";
  }
  const changeTypeLabel = data.change_type?.[0]?.label;
  if(!changeTypeLabel || changeTypeLabel === "Fix") {
    //console.warn("Change Type 'Fix' in: ", filePath, "Skipping..");
    return "";
  }
  date = formatDate(date);

  //Ignoring edge
  if(data.product_area && data.product_area === 'Edge')
    return "";

  if(data.title.endsWith("."))
    data.title = data.title.slice(0, -1);
  const title = date + " - "+ data.title.trim();
  return title;

}
function formatDate(date: Date | string): string {
  return format(date instanceof Date ? date : Date.parse(date), "MMMM d, yyyy");
}

function renameTag(tag: string) {
  return tag.replace(/\s+/g, '-').toLowerCase();
}

async function getRawAndTagsFromFile(matterResult: matter.GrayMatterFile<string>) {
  const { data, content, orig } = matterResult;
  //let fileName = basename(filePath);
  let changeType =data.change_type[0].label;
  let productArea = data.product_area;
  let category = changeLogCategoryId;
  let date = data.date;
  date = formatDate(date);

  let version = data.version;
  if(version && version === "''") version = "";
  let component = "";
  if(data.component && data.component.length >= 1)
     component = data.component[0].label;
  let buildArtifact = "";
  if(data.build_artifact && data.build_artifact.length >= 1)
    buildArtifact = data.build_artifact[0].label;
  let ticket = data.ticket;
  let tags = [];

  let formattedContent = ""
  if(content)  {
    formattedContent = formatContent(content);
  }
  if(changeType) tags.push(renameTag(changeType));
  if(productArea) {
    tags.push(mapProductAreaToTag(productArea));
    category = getSubCategoryFromProductArea(productArea);
  }
  if(component) tags.push(renameTag(component)); 
  let deployments: Map<string, string> = new Map();
  if(buildArtifact) {
    //tags.push(renameTag(buildArtifact)); 
    deployments = await getDeploymentsForBuildArtifact(component, buildArtifact, version);
    //for(let deployment of deployments.keys()) {
    //  tags.push(deployment);
    //}
  }
 

  let raw: string = `
  ## Context
  ---
  **Change Type:** ${changeType}
  **Product area:** ${productArea}
  **Component:** ${component}
  `;
  if(version)
    raw += `**Deployed at:** `+ getDeploymentListString(deployments, false) + "\n";
  if(buildArtifact || ticket) {
    raw += `[details=Technical details]\n`;
    if(buildArtifact)
      raw += `**Build artifact:** ${buildArtifact} ${version? "("+ version +")\n" : "\n"}`;
    if(ticket)
      raw += `**Internal ID:** ${ticket}` + "\n";
    raw += `[/details]\n`;
  }
  raw += `
  ## Description
  ---
  ${formattedContent}
  `;
  
  return {raw: raw, category: category, tags: tags.flat()};
}

function formatContent(content: string) {
  let formattedContent = content.replaceAll("{{< c8y-admon-important >}}", "> **Important**").replaceAll("{{< /c8y-admon-important >}}", "");
  formattedContent = formattedContent.replaceAll("{{< c8y-admon-note >}}", "> **Note**").replaceAll("{{< /c8y-admon-note >}}", "");
  formattedContent = formattedContent.replaceAll("{{< c8y-admon-info >}}", "> **Info**").replaceAll("{{< /c8y-admon-info >}}", "");
  formattedContent = formattedContent.replaceAll("{{< c8y-admon-tip >}}", "> **Tip**").replaceAll("{{< /c8y-admon-tip >}}", "");
  formattedContent = formattedContent.replaceAll("{{< c8y-admon-preview >}}", "> **Preview**").replaceAll("{{< /c8y-admon-preview >}}", "");
  formattedContent = formattedContent.replaceAll("{{< c8y-admon-caution >}}", "> **Caution**").replaceAll("{{< /c8y-admon-caution >}}", "");
  formattedContent = formattedContent.replaceAll("{{< management-tenant >}}", "Management tenant");
  formattedContent = formattedContent.replaceAll("{{< enterprise-tenant >}}", "Enterprise tenant");
  formattedContent = formattedContent.replaceAll("{{< company-c8y >}}", "Cumulocity");
  formattedContent = formattedContent.replaceAll("{{<link-apama-webhelp>}}", "https://cumulocity.com/apama/docs/latest");
  formattedContent = formattedContent.replaceAll("{{<link-apamadoc-api>}}", "https://cumulocity.com/apama/docs/latest/related/ApamaDoc/");
  formattedContent = formattedContent.replaceAll("{{< openapi >}}", "Cumulocity OpenAPI Specification");
  formattedContent = formattedContent.replaceAll("{{< link-c8y-github >}}", "https://github.com/Cumulocity-IoT");
  formattedContent = formattedContent.replaceAll("(/", "(https://cumulocity.com/docs/");
  formattedContent = formattedContent.replaceAll("{{< domain-c8y >}}", "cumulocity.com");
  return formattedContent.replaceAll("{{< product-c8y-iot >}}", "Cumulocity").replaceAll("{{< enterprise-tenant >}}", "Enterprise Tenant"); 
}
function getSubCategoryFromProductArea(productArea: string): number {
  const category = categoryMap[productArea.toLocaleLowerCase() as keyof typeof categoryMap];
  if(category === undefined)
    console.warn("Unknown product area '"+productArea+"', using the main change log category");
  return category ?? changeLogCategoryId;
}

function mapProductAreaToTag(productArea: string) {
  if(productArea.toLowerCase() === "application enablement & solutions")
    return ["app-enablement"];
  if(productArea.toLowerCase() === "device management & connectivity")
    return ["device-management", "device-connectivity"];
  else
    return [renameTag(productArea)];
}

async function getDeploymentsForBuildArtifact(component: string, build_artifact: string, version: string):Promise<Map<string, string>> {
  const deploymentMap = new Map<string, string>();
  //console.log("Checking deployment zones for component: '"+component+"', build artifact: '"+build_artifact + "' and version: '"+version+"'");
  for(let artifact in deploymentObj) {
    if(build_artifact === deploymentObj[artifact].component_name) {

      if(version && version === "''") version = "";
      if (version && !valid(version) && version.split('.').length==4) {
        version=toSemverFormat(version);
      }
      if(version) {
        const environments = [
          {zone: 'c8y-ops-zone-1', clusters: ['eu-latest-cumulocity-com']},
          {zone: 'c8y-ops-zone-2', clusters: ['apj-cumulocity-com', 'jp-cumulocity-com']},
          {zone: 'c8y-ops-zone-3', clusters: ['c8y-cumulocity-com', 'us-cumulocity-com', 'emea-cumulocity-com']}
        ] as const;

        for (const zoneDetails of environments) {
          const zone = zoneDetails.zone;
          const clusters = zoneDetails.clusters;
          for (const cluster of clusters) {
            const environmentDetails = getEnvironmentDetails(artifact, zone, cluster);
            if (environmentDetails?.version && valid(environmentDetails.version) && valid(version) && gte(environmentDetails.version, version)) {
              // Only retrieve updated date when version is equal
              deploymentMap.set(cluster, environmentDetails.updated_at);
            }
          }
        }

        //Abort after first match
        break;
      }
    }
  }
  return deploymentMap;
}

function getDeploymentListString(deploymentMap: Map<string, string>, withDate: boolean) {
  let deploymentListstring = "";
  if(withDate) {
    for (let deployment of deploymentMap.keys()) {
      if(!deploymentListstring)
        deploymentListstring = deployment.replaceAll("-",".") + " ("+deploymentMap.get(deployment)?.slice(0,10)+")";
      else {
        deploymentListstring += ", "+deployment.replaceAll("-",".") + " ("+deploymentMap.get(deployment)?.slice(0,10)+")";
      }
    };
  } else {
    for (let deployment of deploymentMap.keys()) {
      if(!deploymentListstring)
        deploymentListstring = deployment.replaceAll("-",".").replaceAll("c8y.cumulocity.com","cumulocity.com");
      else {
        deploymentListstring += ", "+deployment.replaceAll("-",".").replaceAll("c8y.cumulocity.com","cumulocity.com");;
      }
    };
  }
  return deploymentListstring;
}

function toSemverFormat(version: string){
  const versionParts = version.split('.');
  const semanticVersion = `${versionParts[0]}${versionParts[1]}.${versionParts[2]}.${versionParts[3]}`;
  console.debug("Non-Semantic version format:",version,"converted to semantic format",semanticVersion,"for processing")
  return semanticVersion
}

function getEnvironmentDetails(artifact: string, zone: string, cluster: string) {
  const clusters = deploymentObj[artifact].zones[zone].clusters;
  // support for already migrated eks clusters
  const eksDetails = clusters[`${cluster}-eks`];

  if (eksDetails) {
    return eksDetails;
  }

  return clusters[cluster];
}

function findLinesInString(line: string, content: string):string[] {
  let lines = content.split('\n');
  let lineFound :string[]= [];
  lines.forEach(l => {
    if (l.includes(line)) {
      lineFound.push(l);
    }
  });
  return lineFound;
}
  

