---
weight: 40
title: UI functionalities and features
layout: bundle
sector:
  - getting_started

---

{{< c8y-admon-related >}}
- [Cockpit](/cockpit/cockpit-introduction/) for more details on the {{< product-c8y-iot >}} UI.
- [Managing applications](/standard-tenant/ecosystem/#managing-applications) for more information on managing applications in {{< product-c8y-iot >}}.
- [{{< product-c8y-iot >}} Web developer codex](https://cumulocity.com/codex/) for details on building web applications on top of {{< product-c8y-iot >}}.
{{< /c8y-admon-related >}}


### Main screen elements {#main-screen-elements}

The general structure common to all {{< product-c8y-iot >}} applications includes the following screen elements:

![{{< product-c8y-iot >}} application](/images/users-guide/getting-started/getting-started-screen-elements.png)

<table>
<col width="15%">
<col width="85%">
<thead>
<tr>
<th style="text-align:left">Element</th>
<th style="text-align:left">Description</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align:left"><b>Navigator</b></td>
<td style="text-align:left">On the left you find the navigator. At the top of the navigator the name and logo of the application is displayed, indicating which application you are currently using. Below you find a list of entries leading to the various pages of the application. The entries are grouped into menus and menu items. You can collapse or expand menus in the navigator by clicking the menu name. Clicking the small arrow at the very left of the top bar hides/or unhides the navigator. Per default, it is visible. You can also change the width of the navigator, see [Resizing the navigator](#resizing-the-navigator).</td>
</tr>
<tr>
<td style="text-align:left"><b>Page</b></td>
<td style="text-align:left">"Page" actually refer to the main area in the application. The content provided here depends on the menu item selected in the dashboard. The structuring of the content differs from page to page. Data can, for example, be displayed in a list with a row for each object or you can find it being presented in a grid in which objects are represented by cards. </td>
</tr>
<tr>
<td style="text-align:left"><b>Tabs</b></td>
<td style="text-align:left">Some pages, for example, the page of any particular device, are divided into several tabs, either displayed vertically or horizontally.</td>
</tr>
<tr>
<td style="text-align:left"><b>Top bar</b></td>
<td style="text-align:left"><b>Page title</b><br> At the left of the top bar the title of the active page is displayed, if any. <br><br><b>Breadcrumbs</b><br> Below the title you find the breadcrumbs, that is, the hierarchical path the user has taken to reach the current page. For example: "Devices > All devices > Device 001 > Info". <br> <br><i class="dlt-c8y-icon-search icon-20"></i> <b>Search button</b><br> Clicking the <b>Search</b> button opens a search field to enter text for a full-text search. For details, see <a href="/get-familiar-with-the-ui/gui-features/#search-and-filter-functionality" class="no-ajaxy">Search and filter functionality</a>. Not always available. <br><br><i class="dlt-c8y-icon-ai-sparkles icon-20"></i> <b>Assistant button</b><br> Clicking the <b>Assistant</b> button opens the <a href="/assistant/assistant-introduction/" class="no-ajaxy">Assistant</a>, a context-aware AI chat. Only available in applications that contain the Assistant plugin, and only if the <a href="/assistant/administering-the-assistant/#requirements" class="no-ajaxy">requirements</a> are met. <br><br><i class="dlt-c8y-icon-app-switcher icon-20"></i> <b>Application Switcher button</b><br> Clicking the <b>Application Switcher</b> button opens the <a href="#application-switcher" class="no-ajaxy">application switcher</a> which allows you to quickly switch between applications. <br><br> <img src="/images/icons/user-icon.png" alt="User" style="max-width:100%"> <b>User button</b><br> Right from the Application Switcher button you find the <b>User</b> button with your username. Clicking it opens a context menu with commands related to your account settings. <br> <br>Other buttons/ information may be available in the top bar depending on the application and the page being displayed. </td>
</tr>
<tr>
<td style="text-align:left"><b>Top menu bar</b></td>
<td style="text-align:left">Depending on the active application and the active page, a secondary bar is displayed below the top bar providing further functionalities like a <b>Reload</b> link for reloading the page or a <b>Realtime</b> link for the display of real-time data. <br>A help icon <i class="dlt-c8y-icon-help-outline text-info icon-20"></i> indicates that inline contextual help content is available for the page. Clicking it opens a drawer with a short introduction on the page’s functionality and a direct link to the specific section in the user documentation for more details. Note that the help content is only available in English.</td>
</tr>
<tr>
<td style="text-align:left"><b>Right drawer</b></td>
<td style="text-align:left">Clicking the user icon at the very right of the top bar unhides/hides the right drawer, offering access to the user settings, quick links to other applications and to relevant documentation. Per default, the right drawer is hidden.</td>
</tr>
</tbody>
</table>

On smaller screens, the layout is slightly different. The navigator is hidden and can be accessed by clicking the arrow icon on the top left. Only the active tab is displayed. To switch tabs, click the arrow on the tab header and select a tab from the list.

<img src="/images/users-guide/getting-started/getting-started-small-screen-elements.png" alt="Layout on small devices" style="max-width: 50%">

{{< c8y-admon-info >}}
{{< product-c8y-iot >}} applications provide tooltips when you hover over a particular screen element. When you use {{< product-c8y-iot >}} applications on touch devices, tooltips are shown when you touch a screen element for a longer time.
{{< /c8y-admon-info >}}


### Resizing the navigator {#resizing-the-navigator}

If the names in the navigator are cut off, for example in large asset and device hierarchies, you can make the navigator wider.

Drag the right edge of the navigator to the width you want. You can drag with a mouse, a finger or a pen. The navigator width can be between 200 pixels and half of the browser window width.

To resize the navigator with the keyboard, move the focus to the resize handle at the right edge of the navigator, for example with the **Tab** key. Then use the left and right arrow keys to change the width in steps of 10 pixels. Press **Home** to set the minimum width and **End** to set the maximum width.

To hide the navigator, drag its edge to less than 150 pixels. When you use the keyboard, the width stops at the minimum, so use the **Toggle navigation bar** button in the top bar to hide the navigator. To show it again, click this button, or drag from the left edge of the page below the top bar.

The width is saved in your browser. It is not shared with other browsers or devices, and it is not part of your user settings.

{{< c8y-admon-info >}}
Resizing is not available on small screens.
{{< /c8y-admon-info >}}

### Application switcher {#application-switcher}

The application switcher allows you to quickly switch between applications. Click the **Application Switcher** button at the right of the top bar to display a list of icons representing applications.

<img src="/images/users-guide/getting-started/getting-started-application-switcher.png" alt="Application switcher" style="max-width: 100%">

The application switcher shows all {{< product-c8y-iot >}} applications you currently have access to. These can be [subscribed applications](/standard-tenant/ecosystem/#subscribed-applications) or [custom applications](/standard-tenant/ecosystem/#custom-applications). Just click the icon for the desired application to open it as active application.


### Search and filter functionality {#search-and-filter-functionality}


#### Name search {#name-search}

{{< product-c8y-iot >}} provides a name search, available through the **Search** button <i class="dlt-c8y-icon-search icon-20"></i> at the right of the top bar in the UI.

When you enter a search term in the textbox at the top of the **Search** window, {{< product-c8y-iot >}} displays all assets (including groups, devices, and child devices) whose names contain the term. You can filter the results by selecting the appropriate tab to show only devices or only assets. If you are in the context of a specific asset, you can further restrict the search to its descendants.

<img src="/images/users-guide/getting-started/getting-started-search-result.png" alt="Search result" style="max-width: 100%">

Under **Search results**, you’ll see a list of all assets or devices matching the search criteria.

By default, the search uses a wildcard approach, automatically adding wildcards to the beginning, end, and between each word in your search term. For additional filtering options, click **Go to the assets table** in the bottom right corner. This will display all assets and let you apply more specific filters.

You can navigate through the search results using the arrow keys on your keyboard. Selecting an item with Tab and pressing Enter will navigate you to its details.

#### Filtering {#filtering}

Some pages offer a filtering functionality to filter objects in a list.

![Filter field](/images/users-guide/getting-started/getting-started-filtering.png)

As opposed to the search functionality, on entering filter criteria you must not necessarily enter complete words.

In many cases you can just enter any arbitrary text into the text field, even just 2-3 characters. Entering

```text
cl
```

will reduce the list to all objects containing the string "cl".

In other cases you may enter * as wildcard character to return all objects starting with "cl":

```text
cl*
```

The list is immediately reduced to the selected objects.

{{< c8y-admon-important >}}
On certain pages, the filter mechanism only searches through items shown on a page. This means that if an item is not listed on the respective page, it does not appear in the results. You must load all results first to search through all items. This behavior applies to the following pages:

* Device protocols
* Firmware repository
* Software repository
* Configuration repository
* Tenants
* File repository
{{< /c8y-admon-important >}}

For details on the filtering mechanism in the devices list refer to [To filter devices](/device-management-application/viewing-all-devices/#to-filter-devices).

#### Sorting {#sorting}

In many lists and tables, you can sort the entries by a column. Click the sort icon <i class="dlt-c8y-icon-sort-arrow icon-20"></i> in the column header to sort the entries in ascending or descending order.

The UI sorts text by character code. It does not apply language-specific or region-specific sorting rules, such as the German DIN 5007 dictionary order or phone book order. This has the following effects:

* Uppercase letters come before lowercase letters: A < B < ... < Z < a < b < ... < z.
* Letters with accents or umlauts, such as é, ä, or ö, come after the letters A–Z and a–z. For example, *Ölpumpe* comes after *Zylinder*.
* Text in non-Latin scripts, such as Chinese, Japanese, or Cyrillic, follows the code of each character and not the dictionary order of the language.

Search fields and text filters ignore upper and lower case but treat letters with accents or umlauts as different letters. For example, a search for *a* does not return entries that contain *ä*.

### Real-time behavior of the navigator {#real-time-behavior-of-the-navigator}

In the navigator, changes are not updated in real time, meaning new, removed or renamed devices or groups are not updated immediately.

You only see such changes in the navigator of the application, in which you have made the changes.

**Example**

If you unassign a device from a group in the Device Management application it is immediately removed from the group in the navigator of your current application. However, if you have another window open with another Device Management application, you won't see the changes, but will only see the changes after a refresh or another request (expanding a group in the navigator, for example).
