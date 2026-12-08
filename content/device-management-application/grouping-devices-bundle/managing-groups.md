---
weight: 10
title: Managing groups
layout: redirect
skills:
  - manage-device-groups
helpcontent:
  - label: grouping-devices
    title: Grouping devices
    content: "Devices can be grouped according to your requirements. A device can be located in multiple groups and groups themselves can again be part of multiple groups.


    Select a group from the groups list or from the navigator to see its details. To add a group, click **Add group** at the top right.

    You can easily restructure groups or assign devices to groups by dragging and dropping groups or devices in the navigator."
---

### To view groups {#to-view-groups}

Click **Groups** in the navigator to see all groups in a list format. The list contains both groups and [smart groups](#using-smart-groups).

![Groups list](/images/users-guide/DeviceManagement/devmgmt-groups.png)

For each group, various information is provided, for example the type and name. Click **Configure columns** at the right, to add or remove columns and customize the view to your preference. See also [Configuring columns](/device-management-application/viewing-all-devices/#configuring-columns).

To filter the groups for certain criteria, hover over the column headers and click the respective filter icon <i class="dlt-c8y-icon-filter icon-20"></i>.

See also [To filter devices](/device-management-application/viewing-all-devices/#to-filter-devices).

Note that this function only creates a temporary filter. For permanent filters, you can use the [smart groups](#using-smart-groups) function.

Click a group to view its details.

![Subassets](/images/users-guide/DeviceManagement/devmgmt-group-details.png)

**Subassets page**

At the top of the **Subassets** page, the group icon and type are displayed, followed by the name and the description of the group and the information when the group was created and last updated. You can edit the name and the description directly on the page, see [To edit a group](#to-edit-a-group).

Below, all assets assigned to the group are listed, for example devices and subgroups. For each asset, the type, name, model and alarms are displayed by default. As with the top-level groups list, you can add or remove columns and customize the list to your preference, or you can apply filters to filter the list for certain criteria.

The top menu bar of the **Subassets** page provides the following actions:

* **Assign devices** - Assigns existing devices or their child devices to the group, see [To assign devices to a group](#to-assign-devices-to-a-group).
* **Add group** - Adds a new group as a child of the group, see [To add a group](#to-add-a-group).
* **Add asset** - Creates an asset and adds it to the group. You can use the default **Group** or **Generic Asset** asset definition or an asset definition created in the Digital Twin Manager application. See [Default asset definitions](/dtm/asset-types/#default-asset-definitions) and [To create an asset](/dtm/asset-hierarchy/#to-create-an-asset).

{{< c8y-admon-info >}}
**Add asset** is only available on the **Subassets** page of a group. It is not available on the top-level **Groups** page.
{{< /c8y-admon-info >}}

An asset created with **Add asset** also opens on a **Subassets** page. The properties defined in its asset definition are displayed at the right, for example its location on a map. For details, see [To view an asset](/dtm/asset-hierarchy/#to-view-an-asset).

![Asset properties](/images/users-guide/DeviceManagement/devmgmt-asset-properties.png)

### To add a group {#to-add-a-group}

1. Click **Add group** at the right of the top menu bar.
2. In the resulting dialog box, enter a unique group name and an optional description and click **Next**.
3. In the list, select the devices you want to add. You may apply filters to reduce the number of displayed devices.
4. Click **Create** to create the new group.

The new group will be added to the groups list.

{{< c8y-admon-info >}}
A group can be created with "0" devices in it.
{{< /c8y-admon-info >}}

To add a new group as a child of an existing group, navigate to its **Subassets** page and click **Add Group** in the top menu bar.

### To edit a group {#to-edit-a-group}

1. In the navigator, click a group to open it.
2. On the **Subassets** page, click the edit icon <i class="dlt-c8y-icon-edit text-primary icon-20"></i> next to the name or the description of the group.
3. Enter the new value and click the check icon <i class="dlt-c8y-icon-check text-primary icon-20"></i> to save it. To discard your changes, click the close icon <i class="dlt-c8y-icon-close text-primary icon-20"></i> instead.

For further information on permissions, see [Managing permissions and roles](/standard-tenant/managing-permissions/).

### To delete a group {#to-delete-a-group}

1. Hover over the respective entry you want to delete and click the delete icon <i class="dlt-c8y-icon-editing-trash text-danger icon-20"></i> at the right.
2. In the resulting dialog box, select what to do with the devices in the group:
    * **Keep all devices** - Deletes the group and all groups and assets below it. Devices are not deleted but only removed from the deleted groups.
    * **Delete all devices and their data** - Deletes the group and all groups, assets and devices below it, including child devices. To confirm, enter the name of the group.
3. Click **Delete**.

The group itself is deleted, even if it is also assigned to other groups. Groups, assets and devices below it that are also assigned to another group are not deleted. They remain in the other group, together with everything assigned to them.

{{< c8y-admon-important >}}
Deleting a group is irreversible.
{{< /c8y-admon-important >}}
