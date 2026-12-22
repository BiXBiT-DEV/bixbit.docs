---
title: Logs section
seoTitle: Farm protect | Logs farm protect | BiXBiT Docs
description: This page is intended for viewing and downloading program logs.
order: 0
---
This page is intended for viewing and downloading program logs.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/logs-fp.png)

1. The "Download logs" button - when clicked, downloads a log archive to the downloads folder. The archive contains two or three logs: api.log, proxy.log, and server.log. Downloading logs is needed to contact technical support {you can insert a link to the bot} if you have a problem. Description of the logs:
   - api.log: The file records interactions with the proxy API. Usually contains all API calls and their arguments, and may also contain API command execution errors. The file is needed when an API command fails or to clarify which API requests were made.
   - proxy.log: The file records proxy operation logs (INFO, WARN, ERROR). Contains proxy operation logs, but all important information is displayed in the web panel. Usually this file is needed by technical support, since it contains the full history of proxy operation. For the user, all important information is displayed in the web panel.
   - server.log: The file records server-side proxy operation logs (INFO, WARN, ERROR). Contains server-side proxy operation logs. This file should be checked when errors occur: most likely, the user will notice them by connection errors on the proxy client or on the devices themselves. The file is also needed by technical support.
2. This block contains three buttons. Description from left to right:
   - Coin selection button - two coins are available: LTC and BTC. When a coin is selected, information is displayed only for that coin.
   - Notifications button (bell icon) - when clicked, opens a menu with a list of all notifications.
   - Connection instructions button (question mark icon) - when clicked, opens a window with instructions for connecting devices to the program.
3. Block with critical notifications - when clicked, you can view all critical problems. This block may be absent if there are no critical problems in the logs.
4. Log preview block, which works in real time.