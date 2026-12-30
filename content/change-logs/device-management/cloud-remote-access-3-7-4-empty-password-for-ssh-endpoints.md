---
date: ''
title: Cloud Remote Access accepts an empty password for SSH endpoints
product_area: Device management & connectivity
change_type:
  - value: change-VSkj2iV9m
    label: Fix
component:
  - value: component-KHZSGmQm0
    label: Cloud Remote Access
build_artifact:
  - value: tc-aHRoC2cxY
    label: cloud-remote-access
ticket: DM-6052
version: 3.7.4
---
Previously, you could not save an SSH endpoint with the sign-in method **Username and password** if the password was empty.

Now, you can save the endpoint with an empty password and connect to devices that allow SSH sign-in without a password. The SSH server on the device must accept empty passwords for this user.

For details, see [To add a remote access endpoint via SSH](/cloud-remote-access/setting-up-cloud-remote-access/#to-add-a-remote-access-endpoint-via-ssh).
