---
title: Pools sections
seoTitle: Farm protect | Pools Farm protect | BiXBiT Docs
description: >-
  The Pools page is intended for monitoring connected pools and viewing their
  status, hashrate statistics, shares, and difficulty.
order: 0
---
The Pools page is intended for monitoring connected pools and viewing their status, hashrate statistics, shares, and difficulty.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/pools-fp.png)

1. The "Add pool" button opens a form for adding pools for proxying. More details about adding a pool are described in this [instruction](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Your-Own-Pools-for-Proxying:).
2. This block contains three buttons. Description from left to right:
   - Coin selection button - two coins are available: LTC and BTC. When a coin is selected, information is displayed only for that coin.
   - Notifications button (bell icon) - when clicked, opens a menu with a list of all notifications.
   - Connection instructions button (question mark icon) - when clicked, opens a window with instructions for connecting devices to the program.
3. Contains 3 main blocks:
   - Hashrate - displays the total hashrate of all pools.
   - Shares - number of accepted shares.

   ::: info  
    ***Note!** Why these numbers may differ from the Devices tab:*

      *The Devices tab shows what Farm Protect received from your devices. The Pools tab shows what the pool accepted. The numbers differ for three reasons:*
   - *Farm Protect combines shares from devices and sends fewer but heavier shares to the pool;*
   - *Farm Protect does not send stale and duplicate shares, since the pool would reject them anyway;*
   - *The pool may reject some of the forwarded shares on its own.*

      *Therefore, Shares on the Pools tab may be lower. Accepted Difficulty should be almost the same as on the Devices tab.*
   - Difficulty - total difficulty of all shares.
   :::
4. In the table below, you can select one of the following display options:
   - All - display of all pools.
   - Via Farm Protect - display of pools added through the pool proxying [feature](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Your-Own-Pools-for-Proxying:).
   - Auto pools - display of pools added through the auto pools [feature](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Auto-Pools:). 
5. Search for a pool in the table below works by its address.
6. The "Export to CSV" button allows you to export the pool table below in CSV format.
7. The table contains the following information:
   - Pool url - the URL of the pool.
   - Pool connection - connection type to the pool:
     - TLS &amp; verified - encrypted connection with server certificate verification.
     - TLS - encrypted connection without server certificate verification.
     - TCP - unencrypted connection. Data is transmitted without TLS protection.
   - Status - "Active" if the pool is available and devices can mine to it, and "Inactive" if the pool is unavailable.
   - Difficulty - current mining difficulty on this pool.
   - Devices - number of devices connected to this pool.
   - Last share - how long ago the device sent a share.
   - Connection - opens a menu with proxied pool addresses required for connecting devices to Farm Protect. [**instructions for adding your own pools for proxying**.](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Your-Own-Pools-for-Proxying:)