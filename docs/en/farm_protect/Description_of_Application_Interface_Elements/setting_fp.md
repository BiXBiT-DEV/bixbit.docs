---
title: Settings sections
seoTitle: Farm protect | Settings farm protect | BiXBiT Docs
description: >-
  This section is intended for configuring the program: managing pools,
  configuring XPPS connections, and checking for updates.
order: 0
---
# Settings Section

This section is intended for configuring the program: managing pools, configuring XPPS connections, and checking for updates.

## **Pools Tab**

On this tab, the user can view, add, and delete pools used for proxy operation.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/pool-setting-fp.png)

1. The "Add Pool" button opens a form for adding pools for proxying. More details about adding a pool are described in this [instruction](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Your-Own-Pools-for-Proxying:).
2. The table contains basic information about pools:
   - Pool connection - connection type to the pool:  
     - TLS &amp; verified - encrypted connection with server certificate verification.
     - TLS - encrypted connection without server certificate verification.
     - TCP - unencrypted connection. Data is transmitted without TLS protection.
   - Pool url - the URL of the pool.
   - Pool coin - the pool coin.
   - ASIC port - the local machine port through which devices will connect, and the proxy will connect them to this pool.
   - Actions - two actions are available:  
     - editing the selected pool
     - deleting the selected pool

## **Remote Servers Tab**

On this tab, you can configure the use of XPPS servers.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/server-setting-fp.png)

1. The "Add remote server" button opens a form for [adding a remote server (XPPS).](en/farm_protect/Starting_the_Server_Side_(XPPS).html)
2. Notifications about the remote server state
3. The table contains information about added remote servers:
   - Server url - the remote server address.
   - Username - the remote server username.
   - Password - the remote server user password.
   - Actions - two actions are available:
     - editing the selected server
     - deleting the selected server

## **Update Tab**

A tab for viewing, checking, and installing updates. When the proxy starts, it automatically checks for updates. If a new version is available, you will receive a notification, and a description of changes will appear on the page. After that, you decide whether to install the update. There are also critical updates: the proxy reports the release of such a version, and until you agree to install the update, the program will not work.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/update-setting-fp.png)

1. This block displays information about the current program version. Clicking the "Check update" button starts the search for updates.
2. If a new version is available, this block with a description of changes will appear. Clicking the "Update" button starts the program update.