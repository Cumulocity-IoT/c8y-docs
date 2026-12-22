const allUrls = require('../../all_links.json');
const { ownDomains: OWN_DOMAINS, excludedLinks, resourceMocks: KNOWN_RESOURCE_MOCKS } = require('../../config.cjs');

describe('Link and Routing Validation - Individual URL Checks', () => {
  const urlsWith = Cypress.env('urlsWith') || null;
  const urls = urlsWith
    ? allUrls.filter(item => item.link.includes(urlsWith))
    : allUrls;

  // Diagnostics mode: verbose network + console logging to investigate a
  // failure that isn't reproducible locally. Enable via the workflow's
  // `diagnostics` dispatch input (combine with `branch` + `urlsWith` to
  // scope it to one failing case) - see the `fix-broken-links` skill or
  // README.md "Investigating and fixing a failing run".
  // Cypress coerces --env true/false into real booleans, but env vars set
  // another way could still arrive as the string "true" - handle both.
  const DIAGNOSTICS = String(Cypress.env('diagnostics')) === 'true';
  // Each entry is a plain object, flushed as one NDJSON line per entry
  // (see afterEach below) rather than one free-text blob per test - this
  // lets entries be parsed/aggregated (e.g. grep '[DIAGNOSTIC]' log | sed
  // 's/^.*\[DIAGNOSTIC\] //' | jq -s '...') instead of only eyeballed.
  let diagnosticLog = [];

  // For error responses (429, 403, 503...) the reason for the block is in the
  // headers, not the status: Retry-After says how long to wait, and the
  // rate-limit / server headers and the body hint at which limit was hit
  // (per IP, per user agent, per path). Cypress's own failure message drops
  // them (see summarizeError), so diagnostics mode records them here.
  const DIAGNOSTIC_HEADERS = ['retry-after', 'server', 'via', 'content-type', 'location', 'cf-ray', 'x-cache', 'x-request-id', 'x-ratelimit-limit', 'x-ratelimit-remaining', 'x-ratelimit-reset', 'ratelimit', 'ratelimit-policy', 'x-analytics', 'x-envoy-ratelimited'];
  const errorResponseDetails = (res) => {
    const status = res.statusCode ?? res.status;
    if (!(status >= 400)) return {};
    const all = res.headers || {};
    const headers = {};
    Object.keys(all).forEach((name) => {
      const key = name.toLowerCase();
      if (DIAGNOSTIC_HEADERS.includes(key) || key.includes('ratelimit') || key.includes('rate-limit') || key.includes('retry')) headers[key] = all[name];
    });
    let body;
    if (typeof res.body === 'string') body = res.body.slice(0, 300);
    return { headers, ...(body ? { body } : {}) };
  };
  let currentUrl = null;

  let completedTests = 0;
  const totalTests = urls.length;

  const expectFragmentExists = (doc, fragment) => {
    const decodedFragment = decodeURIComponent(fragment);
    const collectFragments = (root) => {
      const ids = Array.from(root.querySelectorAll('[id]')).map(el => el.id);
      const names = Array.from(root.querySelectorAll('a[name]')).map(a => a.getAttribute('name'));
      return [...ids, ...names].filter(Boolean);
    };

    let allFragments = collectFragments(doc);
    const iframes = doc.querySelectorAll('iframe, frame');
    for (const frame of iframes) {
      try {
        const frameDoc = frame.contentDocument || frame.contentWindow?.document;
        if (frameDoc) {
          allFragments = allFragments.concat(collectFragments(frameDoc));
        }
      } catch (e) {
      }
    }

    const exists = allFragments.some(f => f === decodedFragment);

    // A fragment that matches except for case is by far the most common way
    // this assertion fails - Hugo's `urlize` lowercases change-log anchors,
    // but the source filenames they're derived from often carry a ticket
    // ID's original casing (e.g. `DM-7021`), and browsers match id
    // fragments case-sensitively. Naming the near-match turns an opaque
    // "should exist" into an obvious one-character fix.
    const caseMatch = exists
      ? null
      : allFragments.find(f => f.toLowerCase() === decodedFragment.toLowerCase());

    if (!exists) {
      cy.log(`Available fragments (including frames):\n${allFragments.join('\n')}`);
    }

    // Kept on a single line: the failure is reported as one line (see
    // summarizeError below), and the summary in link-check-result.json uses
    // only its first line.
    const caseHint = caseMatch
      ? ` - but "${caseMatch}" exists, which differs only by case, so the link's fragment casing is wrong`
      : '';

    expect(exists, `An element with id or name = "${fragment}" should exist in HTML or frames${caseHint}`).to.be.true;
  };

  const expectNoUnencodedParentheses = (url) => {
    cy.wrap(url).should('not.match', /[()]/, `URL should not contain unencoded parentheses: ${url}`);
  };

  // See config.cjs (resourceMocks) for what's mocked and why.
  const applyKnownResourceMocks = (link) => {
    KNOWN_RESOURCE_MOCKS.forEach(({ pattern, response, overrides }) => {
      const override = overrides?.find((o) =>
        o.link instanceof RegExp ? o.link.test(link) : o.link === link
      );
      const effectiveResponse = override ? override.response : response;
      if (effectiveResponse === null) return; // explicit opt-out via override
      cy.intercept(pattern, effectiveResponse);
    });
  };

  // Logs every request's start/completion so a request that starts but never
  // completes is visible as the likely cause of a `load` timeout - this is
  // what found the asciinema.org hang. Only active in diagnostics mode.
  // Plain array push only - cy.task()/cy.log() cannot be called from inside
  // an intercept callback (it runs outside Cypress's normal command queue);
  // flushed via the afterEach hook below instead. Wrapped in try/catch so a
  // bug in the logger itself can never block the request pipeline.
  //
  // Uses req.on('response', cb) rather than req.continue(cb): the latter is
  // documented to raise an uncaught exception (failing the test) if the
  // request errors at the network level rather than receiving an HTTP
  // response - which, watching every single sub-resource on a page, is
  // routine transient noise unrelated to the link under test. req.on()
  // simply never fires for such a request, which for our purposes reads the
  // same as a hang (a 'network-start' entry with no matching 'network-done')
  // - the correct signal either way, without turning an unrelated resource's
  // blip into a false failure.
  const applyDiagnosticNetworkLogging = () => {
    if (!DIAGNOSTICS) return;
    cy.intercept('**', (req) => {
      try {
        const start = Date.now();
        diagnosticLog.push({ type: 'network-start', method: req.method, url: req.url, timestamp: new Date().toISOString() });
        req.on('response', (res) => {
          try {
            diagnosticLog.push({ type: 'network-done', url: req.url, statusCode: res.statusCode, ms: Date.now() - start, ...errorResponseDetails(res), timestamp: new Date().toISOString() });
          } catch (e) {
            // never let logging break the request, but don't lose the exception either
            diagnosticLog.push({ type: 'logger-error', message: e.message, timestamp: new Date().toISOString() });
          }
        });
      } catch (e) {
        // ignore - request proceeds normally either way
      }
    });
  };

  // Always-on (also without diagnostics mode): every error response (status
  // 400 or higher) to the page load or cy.request() of the URL under test is
  // logged with its headers as a '[RESPONSE-ERROR]' NDJSON line. Rate limits
  // such as Wikipedia's 429 tend to hit full runs and then not reproduce in
  // a small diagnostics run, so the evidence has to come from the regular
  // run itself, e.g.:
  //   grep '\[RESPONSE-ERROR\]' log | sed 's/^.*\[RESPONSE-ERROR\] //' | jq -s '.'
  // Only error responses are recorded and sub-resources are not watched, so
  // the cost for a passing link is zero. Never throws into the test.
  let errorResponseLog = [];
  const recordErrorResponse = (source, url, res) => {
    try {
      const status = res.statusCode ?? res.status;
      if (!(status >= 400)) return;
      errorResponseLog.push({ type: source, url, statusCode: status, ...errorResponseDetails(res), timestamp: new Date().toISOString() });
    } catch (e) {
      // logging must never break the request
    }
  };

  // Passive: it only listens (no continue, no reply), so the request goes to
  // the server exactly as without it. 'document' limits it to page loads.
  const applyErrorResponseLogging = () => {
    cy.intercept({ resourceType: 'document' }, (req) => {
      try {
        req.on('response', (res) => recordErrorResponse('page-load', req.url, res));
      } catch (e) {
        // ignore - request proceeds normally either way
      }
    });
  };

  // Timing wrapper for cy.request() calls (npm registry lookups, non-HTML
  // resource checks, GitHub blob-file existence checks, content-type
  // sniffing). cy.intercept() only sees requests made by the browser
  // page under test, not cy.request() (which Cypress proxies directly) -
  // so without this, diagnostics mode saw nothing for any URL that never
  // reaches a cy.visit(). Transparent pass-through (byte-for-byte
  // cy.request(options)) when diagnostics is off.
  const requestWithDiagnostics = (options) => {
    const url = typeof options === 'string' ? options : options.url;
    if (!DIAGNOSTICS) {
      return cy.request(options).then((response) => {
        recordErrorResponse('request', url, response);
        return response;
      });
    }
    const start = Date.now();
    diagnosticLog.push({ type: 'request-start', url, timestamp: new Date().toISOString() });
    return cy.request(options).then((response) => {
      diagnosticLog.push({ type: 'request-done', url, statusCode: response.status, ms: Date.now() - start, ...errorResponseDetails(response), timestamp: new Date().toISOString() });
      recordErrorResponse('request', url, response);
      return response;
    });
  };

  // Visits a URL like cy.visit(), additionally capturing console.error/warn
  // calls and (via the describe-level uncaught:exception listener below)
  // unhandled page errors into diagnosticLog when diagnostics mode is on.
  // A no-op wrapper (byte-for-byte cy.visit(url, options)) otherwise.
  const visitWithDiagnostics = (url, options = {}) => {
    if (!DIAGNOSTICS) {
      cy.visit(url, options);
      return;
    }
    const onBeforeLoad = (win) => {
      options.onBeforeLoad?.(win);
      ['error', 'warn'].forEach((level) => {
        const original = win.console[level];
        win.console[level] = (...args) => {
          try {
            diagnosticLog.push({ type: 'console', level, message: args.map(String).join(' '), timestamp: new Date().toISOString() });
          } catch (e) {
            // never let logging break the page, but don't lose the exception either
            diagnosticLog.push({ type: 'logger-error', message: e.message, timestamp: new Date().toISOString() });
          }
          original.apply(win.console, args);
        };
      });
    };
    cy.visit(url, { ...options, onBeforeLoad });
  };

// Note: On GitHub pages, heading IDs are prefixed with "user-content-".
  const checkGithubFragment = (fragment) => {
    cy.document().then((doc) => {
      const ids = Array.from(doc.querySelectorAll('[id]')).map(el => el.id.replace(/^user-content-/, ''));
      cy.log(`Available GitHub IDs:\n${ids.join('\n')}`);
      const exists = ids.some(id => id === fragment);
      expect(exists, `Element with id "user-content-${fragment}" should exist in GitHub page`).to.be.true;
    });
  };

  const checkRegularFragment = (fragment) => {
    cy.document().then((doc) => {
      expectFragmentExists(doc, fragment);
    });
  };

  // Text fragment directives: #:~:text=[prefix-,]textStart[,textEnd][,-suffix]
  const checkTextFragment = (fragment) => {
    const textParam = fragment.replace(/^:~:text=/, '');
    const parts = textParam.split(',');
    // Skip prefix- (ends with '-') and suffix (starts with '-'); take first plain part
    const textStart = parts.find(p => !p.endsWith('-') && !p.startsWith('-')) || parts[0];
    const decodedText = decodeURIComponent(textStart);
    cy.contains(decodedText).should('exist');
  };

  // Cypress errors for failed requests and page loads have many lines. The
  // first one is only a heading such as "`cy.visit()` failed trying to load:",
  // the URL and the cause (for example "Error: connect ECONNREFUSED") follow
  // after blank lines. This joins those lines into one line and stops at the
  // separator or at the explanatory text that Cypress adds at the end ("The
  // request we sent was", "Common situations why this would fail"), which is
  // the same for every failure. One-line messages stay as they are.
  const summarizeError = (message) => {
    const lines = [];
    for (const line of message.split('\n').map(l => l.trim()).filter(Boolean)) {
      if (/^-{5,}$|^The request we sent was|^Common situations/.test(line)) break;
      lines.push(line);
    }
    return lines.join(' ');
  };

  Cypress.on('fail', (error) => {
    const sourceFiles = Cypress.env('sourceFiles');
    const shortMessage = summarizeError(error.message);

    const message = [
      shortMessage,
      sourceFiles ? `Source files:\n - ${sourceFiles.join('\n - ')}` : ''
    ].join('\n');

    const cleanError = new Error(message);
    cleanError.stack = null;
    throw cleanError;
  });

  // Only fail on an uncaught exception when it happens on a page we own
  // (see ownDomains in config.cjs) - a JS error on some third-party site a link
  // points to isn't signal about whether that link is valid. Registered
  // once here (not per-test) since Cypress.on persists for the whole run;
  // cypress/support/e2e.js still has its own uncaught:exception handler for
  // the rare case of a genuine cumulocity.com-domain error that turns out
  // to be known-harmless - both handlers run independently, and either one
  // returning `false` suppresses the failure.
  Cypress.on('uncaught:exception', () => {
    const isOwnDomain = currentUrl && OWN_DOMAINS.some((d) => currentUrl.includes(d));
    if (!isOwnDomain) return false;
  });

  // Diagnostics mode: log uncaught page errors without changing today's
  // fail-on-uncaught-exception behavior (not returning `false` here leaves
  // the default handling - and any other registered handler - untouched).
  // Registered once here rather than per-test to avoid stacking a new
  // listener (and duplicate log lines) for every URL under test.
  if (DIAGNOSTICS) {
    Cypress.on('uncaught:exception', (err) => {
      diagnosticLog.push({ type: 'uncaught-exception', message: err.message, timestamp: new Date().toISOString() });
    });
  }

  const isExcluded = link =>
    excludedLinks.some(entry =>
      entry instanceof RegExp ? entry.test(link) : entry === link
    );

  urls.forEach((item) => {
    if (!urlsWith && isExcluded(item.link)) {
      it.skip(`should validate URL (excluded): ${item.link}`, () => {});
      return;
    }
    
    it(`should validate URL: ${item.link}`, () => {
      const url = item.link;
      currentUrl = url;
      // Order matters: cy.intercept() gives priority to the most-recently
      // registered matching handler, and an explicit req.continue() sends
      // the request straight to the real server, bypassing earlier
      // registrations entirely. Mocks must be registered AFTER (i.e. win
      // over) the diagnostic logger, or diagnostics mode would silently
      // re-introduce hangs that are already fixed via config.cjs's resourceMocks.
      applyDiagnosticNetworkLogging();
      applyErrorResponseLogging();
      applyKnownResourceMocks(url);
      const fragment = url.includes('#') ? url.split('#').slice(-1)[0] : null;
      const isTextFragment = fragment !== null && fragment.startsWith(':~:text=');
      const isCodexPage = url.includes('/codex/');
      const isApiPage = url.includes('/api/');
      const isGithubPage = url.includes('github.com');
      const isGithubBlobLine = url.includes('github.com') && /\/blob\/[^#]+#L\d+(-L\d+)?$/.test(url);
      const nonHtmlExtensions = ['.txt','.json','.pdf','.zip','.csv','.xml','.not','.bin','.dat','.tar','.gz','.rar','.xsd','.yaml','.pot'];
      const hasNonHtmlExtension = nonHtmlExtensions.some(ext => url.endsWith(ext));
      const isNonHtmlResource = hasNonHtmlExtension || url.includes('/files/') || url.includes('/downloads/');
      const isNpmPackagePage = url.startsWith('https://www.npmjs.com/package/');
      if (isNpmPackagePage) {
        const m = url.match(/^https:\/\/www\.npmjs\.com\/package\/(@[^/]+\/[^#?]+)/);
        const pkg = m ? m[1] : null;
        const encodedUrl = pkg ? url.replace(pkg, encodeURIComponent(pkg)) : url;

        if (pkg) {
          requestWithDiagnostics({
            url: `https://registry.npmjs.org/${pkg}`,
            failOnStatusCode: false,
            headers: { Accept: 'application/vnd.npm.install-v1+json' }
          }).then((res) => {
            expect(res.status, `npm registry status for ${pkg}`).to.eq(200);
          });
        }
        completedTests++;
        return;
      }
  
      Cypress.env('sourceFiles', item.files);
      expectNoUnencodedParentheses(url);

      if (isNonHtmlResource) {
        cy.log(`Validating non-HTML resource: ${url}`);
        requestWithDiagnostics({
          url: url,
          failOnStatusCode: false
        }).then((response) => {
          expect(response.status).to.be.oneOf([200, 201, 202, 203, 204, 301, 302, 304]);
  
          if (url.endsWith('.json')) {
            expect(response.body).to.be.an('object');
          }
        });
        completedTests++;
        return;
      }

      if (isCodexPage) {
        visitWithDiagnostics(url);
      
        cy.get('[data-cy="c8y-title--title-outlet"] .text-truncate')
          .invoke('text')
          .should('not.be.empty')
          .and('not.match', /404 not found/i);
      
        cy.url().should('eq', url);
      
        if (fragment) {
          if (fragment.startsWith('/')) {
            cy.location('hash').should('eq', `#${fragment}`, `URL hash should match the fragment: #${fragment}`);
          } else {
            cy.get(`#${fragment}`)
              .should('exist', `Fragment "${fragment}" does not exist on the page`)
              .then(() => {
                cy.document().then((doc) => {
                  const ids = Array.from(doc.querySelectorAll('[id]')).map((el) => el.id);
                  cy.log(`Available elements with IDs on the page:\n${ids.join('\n')}`);
                });
              });
          }
        }
      }
      else if (isApiPage) {
        visitWithDiagnostics(url);
        if (fragment) {
          if (isTextFragment) {
            checkTextFragment(fragment);
          } else {
            cy.get(`[id="${fragment}"]`).should('exist');
          }
        }
      }
      else if (isGithubBlobLine) {
        const baseUrl = url.split('#')[0];
        const match = url.match(/#L(\d+)/);
        const lineNumber = match ? match[1] : null;
        requestWithDiagnostics({ url: baseUrl, failOnStatusCode: false }).then((res) => {
          expect(res.status, `GitHub blob file should exist: ${baseUrl}`)
            .to.be.oneOf([200, 301, 302]);
        });
        if (lineNumber) {
          visitWithDiagnostics(baseUrl);
          const selector = `#L${lineNumber}, #LC${lineNumber}`;
          cy.get(selector).should('exist');
        }
      }
      else if (isGithubPage && fragment) {
        visitWithDiagnostics(url);
        if (isTextFragment) {
          checkTextFragment(fragment);
        } else {
          checkGithubFragment(fragment);
        }
      }
      else if (fragment) {
        visitWithDiagnostics(url, {failOnStatusCode: false, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0 Safari/537.36' }});
        if (isTextFragment) {
          checkTextFragment(fragment);
        } else {
          checkRegularFragment(fragment);
        }
      }
      else {
        requestWithDiagnostics({
          url: url,
          failOnStatusCode: false
        }).then((response) => {
          const contentType = response.headers['content-type'] || '';
          if (!contentType.includes('text/html')) {
            cy.log(`Non-HTML content detected for ${url}, skipping cy.visit()`);
            expect(response.status).to.be.oneOf([200, 201, 202, 203, 204, 301, 302, 304]);
            expect(response.body).not.to.be.empty;
          } else {
            visitWithDiagnostics(url);
            cy.document().its('body').should('not.be.empty');
          }
        });
      }
      
      completedTests++;
    });
  });

  afterEach(() => {
    cy.log(`Progress: ${completedTests}/${totalTests}`);
    if (errorResponseLog.length) {
      errorResponseLog.forEach((entry) => {
        cy.task('log', `[RESPONSE-ERROR] ${JSON.stringify({ link: currentUrl, ...entry })}`);
      });
      errorResponseLog = [];
    }
    if (diagnosticLog.length) {
      // One NDJSON line per entry, each tagged with the URL under test
      // (`link`) so entries can be grouped/filtered after the fact even
      // though a single test can log several sub-resource requests -
      // e.g.: grep '\[DIAGNOSTIC\]' log | sed 's/^.*\[DIAGNOSTIC\] //' | jq -s '.'
      diagnosticLog.forEach((entry) => {
        cy.task('log', `[DIAGNOSTIC] ${JSON.stringify({ link: currentUrl, ...entry })}`);
      });
      diagnosticLog = [];
    }
  });
});