---
weight: 45
title: Contacts
layout: redirect
sector:
  - platform_administration
---

On the **Contacts** page, you specify the people in your organization whom {{< company-c8y >}} contacts. The page has a section for each of the following contacts:

- **Billing**: Receives questions about invoices, payments, and subscriptions.
- **Operations**: Receives notifications about maintenance, incidents, and service changes.
- **Security**: Receives notifications about security incidents and vulnerabilities.
- **Data protection**: Receives requests about personal data and privacy.

{{< c8y-admon-req >}}
ROLES & PERMISSIONS:

- To view the contacts: READ permission for the permission type "Option management".
- To edit or clear the contacts: ADMIN permission for the permission type "Option management".

{{< /c8y-admon-req >}}

<img src="/images/users-guide/Administration/admin-tenant-contacts.png" alt="Contacts page" style="max-width: 100%">

### To edit the contacts {#to-edit-the-contacts}

1. Click **Contacts** in the **Settings** menu in the navigator.
2. In the section of a contact, enter the **Full name**, **Title**, **Email**, and **Phone number**. If you fill in any field of a contact, **Full name** and **Email** are required. Enter the phone number in the international format, for example, "+49 211 12345678".
3. Click **Save**.

{{< product-c8y-iot >}} saves the changed contacts. Each section shows when its contact was last updated.

Each contact is optional. To remove a contact, click **Clear** in its section, for example, **Clear billing contact**, and then click **Save**.

If you leave the page with unsaved changes, a dialog asks you to confirm that you want to discard them.
