---
title: Analyzing measurements with Lake Analytics
description: "Chart and compare the measurement history of your devices in Cockpit, and let AI agents in the AI Agent Manager answer questions about it."
weight: 47
draft: true
layout: bundle
outputs:
  - html
  - json
  - markdown
sector:
  - data_analytics
---

{{< c8y-admon-info >}}
Lake Analytics is in private preview. This guide is a first draft for the preview customers. Features, limits, and names can change before general availability.
{{< /c8y-admon-info >}}

Lake Analytics reads the measurements in your lakehouse and their hourly and daily aggregates. For details on the aggregates, see [Querying aggregated measurements](/streaming-lake-ingestion/querying-aggregated-measurements/). You use Lake Analytics in two ways:

* In Cockpit, on the pages **Time series analytics** and **Series comparison**, in the navigator group **Lake analytics**.
* In the AI Agent Manager, through the analytics tools. An AI agent uses the tools to answer questions about your measurement history.

Both ways only read data. They cannot change, add, or delete measurements.

### Series, devices, and data levels {#concepts}

A series is one measurement of a device, written as `fragment.series`, for example `c8y_Temperature.T`. The series name comes from the measurement table in your lakehouse.

Lake Analytics selects the data level from the length of the time range:

* **2 days or less:** The single measurements. If the range contains more than 2,000 measurements, Lake Analytics shows a sample of 2,000. The sample always contains the first, the last, the smallest, and the largest measurement.
* **More than 2 days:** The hourly or daily aggregates. Each time span shows the first, the smallest, the largest, and the last measurement of the span.

A measurement holds its value until the next measurement of the series, for a maximum of 60 minutes. Time in which no measurement holds a value is a gap.

### Time series analytics {#time-series-analytics}

The page **Time series analytics** shows one series of one device in detail.

#### Selecting a series {#tsa-select}

1. In the action bar, click **Find series or devices**.
2. Type a part of a device name, a device type, or a series name. The results show matching **Devices** and **Data points**.
3. Select a series. Use the arrow keys and Enter, or click it.

When the search field is empty, it shows your **Favorites** and the series that you **Recently viewed**. To add a series to your favorites, click the star next to it, or click **Add to favorites** in the action bar. Cumulocity saves your favorites with your user.

#### Selecting the time range {#tsa-range}

The chart starts with the last day. To change the range, use one of the following:

* The range dropdown in the action bar: **Last hour**, **Last day**, **Last week**, **Last month**, or a custom range with **From** and to. **Reset** goes back to the last day.
* Drag across the chart to zoom into that range.
* The overview below the chart shows the full history of the series. Drag the window to move the range. Drag an edge of the window to make the range longer or shorter. The label next to the overview shows the length of the range.

To load the data again, click **Reload chart**.

#### Chart layers {#tsa-layers}

The chart has three layers:

* **Raw:** The measurements. For ranges of more than 2 days, each time span shows up to four points: First, Min, Max, and Last.
* **Smoothed:** A moving average of the values.
* **Confidence band:** The range in which the smoothed values usually lie. A value outside the band differs from the recent trend.

Hover over a point to see its value, its time, and its point type:

| Point type | Meaning |
| --- | --- |
| First | The first measurement of the time span |
| Min | The smallest measurement of the time span |
| Max | The largest measurement of the time span |
| Last | The last measurement of the time span |
| Held | The time span contains no measurement. An earlier measurement still holds its value. |

The line breaks where the series has a gap. A break shows that no measurement holds a value for that time, for example because the device was offline.

#### Display settings {#tsa-display}

Click **Display settings** below the chart to change the chart:

* **Raw**, **Smoothed**, and **Confidence band** show or hide a layer.
* **Show legend** shows the names and colors of the layers.
* **Show points** marks each point on the line.
* **Draw as steps** draws the series as steps. A step keeps its value until the next measurement. Use steps for states and counters, and lines for continuous values such as temperatures. Lake Analytics selects steps automatically for a series with few distinct values. Your selection applies until you close the browser tab.

#### Statistics {#tsa-statistics}

The tab **Statistics** describes the values in the selected range: **Average**, **Minimum**, **Maximum**, **Range**, **Count**, **Variance**, **Standard deviation**, **Coefficient of variation**, and **Standard error of the mean**.

Two small charts follow:

* **Spread over time (minimum / average / maximum)** shows how far the values spread in each part of the range.
* **Sample density** shows how many measurements each part of the range contains. A low part shows that the device sent fewer measurements.

#### Distribution {#tsa-distribution}

The tab **Distribution** shows how long the series had each value in the selected range. The bars show time, not the number of measurements. A device that sends only when its value changes therefore gets the same distribution as a device that sends every minute.

Lines mark the 25th, 50th, 75th, and 95th percentile (P25, P50, P75, P95). Below the chart, the tab shows the **Median (P50)**, the **Interquartile range (P75-P25)**, and the **Covered time**: the time in which a measurement holds a value.

To look at one part of the values, drag the two handles of the value filter and click **Refresh**.

For ranges of more than 2 days, the distribution is an estimate from the aggregates. It covers whole hours or days.

#### Annotations {#tsa-annotations}

An annotation marks a time range of a series with a title, a description, and a severity: **Anomaly**, **Maintenance**, **Threshold Exceeded**, or **Other**. Cumulocity saves annotations as events of the device. Other users with access to the device see them.

To create an annotation:

1. On the tab **Annotations**, click **Add annotation**.
2. Drag across the range on the chart. With the keyboard, select the chart, press Shift and the arrow keys to select the range, and press Enter. Press Esc to cancel.
3. Enter a **Title**, a **Description**, and a **Severity**, and click **Save**.

The chart shows each annotation as a band with its title. The tab **Annotations** lists all annotations of the series. In the list, you can search, use **Zoom to** to show the range of an annotation, and **Edit** or **Delete** an annotation. The edit form shows who created the annotation.

#### Other actions {#tsa-actions}

* **Compare series** opens the selected series and range on the page **Series comparison**.
* **Open in Device Management** opens the device in the Device Management application. The button only shows if you have access to Device Management.

### Series comparison {#series-comparison}

The page **Series comparison** shows up to 20 series of one or more devices in one chart. Series with the same unit share an axis.

#### Adding and removing series {#sc-series}

1. Type a part of a device name or a series name in **Find series or devices**.
2. Select a device to see its series, or select a series to see its devices.
3. Select a series to add it to the chart.

Each series in the chart has a chip above the chart, in the color of its line. A chip shows the device, the series, and the unit, and has the following buttons:

* **Lines** or **Steps** switches between line and step drawing for this series.
* **View** opens this series on the page **Time series analytics**, with the same time range.
* **×** removes the series from the chart.

#### Selecting the time range {#sc-range}

Use the range dropdown in the action bar, drag across the chart, or use the overview below the chart. These work as on the page **Time series analytics**.

#### Keyboard navigation {#sc-keyboard}

Click the chart or move the focus to it with Tab. Then use the following keys:

| Key | Action |
| --- | --- |
| Left arrow | Move the range back by 10% of its length. |
| Right arrow | Move the range forward by 10% of its length. |
| Up arrow | Make the range 10% longer. |
| Down arrow | Make the range 10% shorter. |

The arrow keys only change the chart while the chart has the focus.

#### Sharing a chart {#sc-share}

Click **Copy link** to copy a link to the chart. The link contains the series and the time range. A user who opens the link sees the same chart, if the user has access to the devices. If the link contains a series that cannot be read, the page shows a notice and opens the other series.

### Analytics tools for AI agents {#ai-tools}

The analytics tools let an AI agent in the AI Agent Manager answer questions about your measurement history. For example, an agent can find the devices that record a series, describe the values of last week, or name the 10 devices with the longest silence. For details on agents and tools, see [Agents](/ai/agents/) and [Tools and MCP servers](/ai/tools-mcp/).

#### Turning on the tools {#ai-enable}

The tools are off by default. Your operator turns them on when deploying Lake Analytics. Your tenant needs the AI Agent Manager.

{{< c8y-admon-info >}}
If Lake Analytics is already installed on your tenant, your operator must create the application again to turn on the tools. The application receives the permission for the tools only when it is created.
{{< /c8y-admon-info >}}

When the tools are on, Lake Analytics adds the MCP server `analytics` to the AI Agent Manager. To use the tools, assign them to an agent on the tab **Tools** of the agent. If you remove the MCP server, Lake Analytics adds it again within about 1 minute.

An agent reads only the data that the user of the agent can read. Agents cannot read the data of another tenant.

#### Tools {#ai-tools-list}

| Tool | Answers |
| --- | --- |
| `analytics_list_series` | Which series exist on the tenant |
| `analytics_search_devices` | Which devices match a name or a type |
| `analytics_devices_for_series` | Which devices record a series |
| `analytics_series_for_device` | Which series a device records |
| `analytics_fetch_series` | The values over a time range, for up to 5 device and series pairs |
| `analytics_summarize_series` | Statistics over a time range: mean, time-weighted mean, minimum, maximum and when they occurred, count, sum, standard deviation, first and last value, age of the last value, longest gap, number of value changes, total increase and decrease, covered time, and whether the series is a step or a line |
| `analytics_series_distribution` | How long the series had each value: a histogram of time, percentiles, or the time in value ranges that you name |
| `analytics_data_coverage` | The time of the first and the last measurement of each series |
| `analytics_rank_devices` | The devices with the highest or lowest value of one statistic, for example the highest mean temperature or the oldest last measurement |

#### Example questions {#ai-examples}

* "Which devices record `c8y_Temperature.T`?"
* "Summarize the temperature of pump 12 for last week."
* "How long was the pressure of tank 3 above 8 bar in the last 30 days?"
* "Which 10 devices of type `c8y_Pump` had the highest mean temperature last month?"
* "Which devices have not sent a battery measurement for more than one hour?"
* "Since when does device 4711 record its voltage?"

#### How to read the answers {#ai-answers}

* **Answers are limited and say so.** An answer contains at most 200 rows per series and 140 rows in total. If more data exists, the answer says how many rows it shows.
* **A range that is too long is refused.** The agent gets an error with the longest range that works. A summary, a distribution, or a ranking accepts up to 730 days. A fetch of values accepts up to 200 days.
* **Fetch results are not averages.** For ranges of more than 2 days, a fetch shows the first, smallest, largest, and last value of each time span. For a mean, the agent uses `analytics_summarize_series`, which calculates it from all measurements.
* **Distributions describe time.** A median of 21.5 means that the series was at or below 21.5 for half of the covered time.
* **Gaps are listed.** An answer lists up to 10 gaps per series, the longest first.
* **A counter reset is a decrease.** It does not reduce the total increase of a counter.

### Preview limits {#preview-limits}

* **Recent data:** The aggregates end 50–120 minutes before the current time, the daily aggregates up to 1 day and 1 hour. Ranges of more than 2 days therefore do not show the newest measurements. For the most recent values, select a range of 2 days or less. An empty last hour in an agent answer does not mean that the device stopped sending.
* **Late measurements:** A measurement that arrives more than 50 minutes after the end of its hour is not in the aggregates.
* **Held time:** A measurement holds its value for a maximum of 60 minutes. A device that sends less often shows a gap between its measurements.
* **Series per chart:** **Series comparison** shows up to 20 series. **Time series analytics** shows one series.
* **AI agents:** Up to 5 device and series pairs per request, 140 rows per answer, 50 devices per ranking. The tools are available only in the AI Agent Manager of your tenant.
* **Changes in the preview:** A preview release can rebuild the aggregates. Until the rebuild is complete, ranges of more than 2 days show no data for the missing time.

{{< c8y-admon-info >}}
The values in this section are default values. Your operator can change the wait time after the end of the hour, the maximum held time, and the limits of the analytics tools.
{{< /c8y-admon-info >}}
