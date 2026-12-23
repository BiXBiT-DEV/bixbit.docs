---
title: Devices section
seoTitle: Farm protect | Devices Farm protect | BiXBiT Docs
description: >-
  The Devices page is intended for monitoring connected devices and viewing
  their main operating parameters.
order: 0
---
The Devices page is intended for monitoring connected devices and viewing their main operating parameters.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/devices-fp.png)

1. The "Expand analytics" button opens a form offering to connect AMS and describing its advantages.
2. The "Optimize performance" button opens a form offering to install our firmware for your devices.
3. This block contains three buttons. Description from left to right:
   - Coin selection button - two coins are available: LTC and BTC. When a coin is selected, statistics are displayed only for that coin.
   - Notifications button (bell icon) - when clicked, opens a menu with a list of all notifications.
   - Connection instructions button (question mark icon) - when clicked, opens a window with instructions for connecting devices to the program.
4. Contains 3 main blocks:
   - Hashrate - current total hashrate of the devices.
   - Shares - number of accepted shares.
    ::: info  
     ***Note!** Why these numbers may differ from the Pools tab:*
   
     *The Devices tab shows what Farm Protect received from your devices. The Pools tab shows what the pool accepted. The numbers differ for three reasons:*
     - *Farm Protect combines shares from devices and sends fewer but heavier shares to the pool;*
     - *Farm Protect does not send stale and duplicate shares, since the pool would reject them anyway;*
     - *The pool may reject some of the forwarded shares on its own.*
   
     *Therefore, Shares on the Devices tab may be higher. Accepted Difficulty should be almost the same as on the Pools tab.*
     :::
   - Difficulty - total difficulty of all shares.
5. Selection of displayed devices in the table below; the following display options can be selected in the table:
   - All - display of all devices.
   - Via Farm Protect - display of devices added through pool proxying. [**Instructions for Adding Your Own Pools for Proxying.**](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Your-Own-Pools-for-Proxying:)
   - Auto device - display of devices added through the auto pools feature. [I**nstructions for Adding Auto Pools.**](en/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#Instructions-for-Adding-Auto-Pools:)
6. The "Export to CSV" button allows you to export the device table below in CSV format.
7. Search in the table works by device IP address, pool address, and worker name.
8. The table contains the following information:
   - Worker - the device worker it is mining to.
   - Status - "Active" if the device is active and mining, and "Inactive" if the device is not mining now or has disconnected from the proxy.
   - Pool url - the URL of the pool the device is mining to.
   - Pool connection - connection type to the pool:
     - TLS &amp; verified - encrypted connection with server certificate verification.
     - TLS - encrypted connection without server certificate verification.
     - TCP - unencrypted connection. Data is transmitted without TLS protection.
   - Difficulty - current mining difficulty for this device.
   - HR (avg) - average hashrate of the device over the entire operation time.
   - HR (1h) - device hashrate over 1 hour.
   - HR (10m) - device hashrate over 10 minutes.
   - Elapsed - total time the device has been connected to the proxy.
   - Last share - how long ago the device sent a share.