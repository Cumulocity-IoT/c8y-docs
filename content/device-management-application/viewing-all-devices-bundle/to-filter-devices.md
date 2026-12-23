---
weight: 20
title: To filter devices
layout: redirect
skills:
  - list-and-query-devices
---

The device list offers a filtering functionality to filter devices in the list for specific criteria.

Filtering is available on every column. Click the filter icon <i class="dlt-c8y-icon-filter icon-20"></i> next to the name of the column you want to set a filter for.

Specify your filter options in the dropdown list.

Most columns represent text fields. You can find devices by text in two ways:

- **Search field**: Enter part of a device name or serial number, or a complete device ID, in the search field above the list. The search ignores upper and lower case and matches part of a name or serial number.
- **Column filter**: Click the filter icon in a column header and enter text in the textbox. Without a wildcard, the filter returns only devices whose value exactly matches the text, including upper and lower case. To match part of a value, use the * wildcard, for example, `*sensor*` or `sensor*`. A filter with a wildcard ignores case.

Click **+ Add next** to add another textbox if you want to filter for more than one term.

Apart from filtering for text there are several other options:

- In case of date fields (for example **Registration date**), you specify a date range to filter for.
- In the **Status** column you can filter for various criteria representing the send, push or maintenance status of the device.
- In the **Alarm** column the filtering options you may select correspond to the alarm types (critical, major, minor, warning, no alarms).
- In the **Group** column, select groups from the group tree. To show the subgroups of a group, click the arrow at the left of its name. The filter shows only the devices assigned directly to the selected groups; devices in their subgroups are not included. To include them, select each subgroup that holds devices.
- For custom columns, select **Only rows where value is defined** to filter based on whether the fragment exists, or specify one or more filter terms the entry must match.

Finally, click **Apply** to carry out the filtering.

The devices list will now only display devices matching the filtering options.

Sorting is available on every column. Click the sort icon <i class="dlt-c8y-icon-sort-arrow icon-20"></i> in the respective column header once to sort the entries in ascending order and twice to sort the entries in descending order. Click the sort icon <i class="dlt-c8y-icon-sort-arrow icon-20"></i> once more to remove sorting for this column.

{{< c8y-admon-info >}}
If you select to sort a text field, for example, device name, in ascending or descending order, keep in mind that the resulting alphabetical sorting is based on ASCII/UTF: A < B < ... < Z < ... < a < b ... < z. Names starting with lower case letters will be sorted below all names with uppercase letters or vice versa. For details, see [Sorting](/get-familiar-with-the-ui/gui-features/#sorting).
{{< /c8y-admon-info >}}

Click **Clear filters** in the table header if you want to clear all filters and view all devices.
