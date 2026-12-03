---
title: Log Export
seoTitle: Export Logs from Antminer and Whatsminer | BiXBiT Docs
description: >-
  Export Antminer and Whatsminer logs for troubleshooting: download them from
  the BiXBiT firmware web interface or use WhatsMinerTool Remote Ctrl > Export
  Log.
order: 0
---
# Log Export

If your device experiences crashes or errors, you can export its logs to analyze the device's behavior and determine the causes of these errors.

## Antminer

### Via the Device's Web Interface on BiXBiT Firmware

- Go to the **Miner Log** section.
- Open the **Download** tab.
- **Select the dates** for which you want to download logs.
- **Choose a folder** on your computer to save the logs.

## Whatsminer

### Using WhatsminerTool

![WhatsMinerTool: miner ticked, Remote Ctrl opens the Remote Control Dialog with Export Log among the options](/images/image-79.png)

- **Step 1:** Select the IP address of the device whose operation logs you want to export. You can select multiple devices.
- **Step 2:** Go to **\[Remote Ctrl\]**.
- **Step 3:** Select **\[Export Log\]**.
- **Step 4:** Confirm by clicking **\[OK\]**.
- **Step 5:** In the dialog box that opens, select the directory where you want to save the logs.
- **Step 6:** Click **\[OK\]** to start the log export process.
  ![Browse for Folder dialog: LOGS folder selected as the log export directory](/images/image-80.png)

During the export, the **\[Remote Ctrl\]** button will be renamed to **\[Stop\]**. You can click it if you want to interrupt the log export process.

After a while, a file(s) named like "**192.168.88.79.20220628161335.tgz**" will appear in the folder you selected earlier.

### Via the Device's Web Interface on BiXBiT Firmware

- Open the device's web interface.
- Go to the **Status** -&gt; **Miner Status** section.
- Click the **Download Logs** button.
- Wait for the "**Preparing logs**" process to finish (from 20 seconds to 2 minutes).
- Select a folder to save the file.

The file will be named like "**M60\_VK20\_2026-08-14\_18-18.tgz**".

## For WhatsMiner and Antminer via AMS

::: warning
This method works only with the new AMS version on the new domains: [https://amsnew.bixbit.tech/](https://amsnew.bixbit.tech/), [https://amsnew.bixbit.io/](https://amsnew.bixbit.io/) and [https://amsnew.bixbit.pro/](https://amsnew.bixbit.pro/). This version of the AMS monitoring system supports WhatsMiner devices version 1.8.1 and higher, as well as Antminer devices version 1.0.0 and higher.
:::

- **Step 1:** Go to the "Miners" tab in AMS. Open the device whose logs you want to export: click the device name in the "Miner" column.
![Miners tab -> Click the device name in the Miner column](/images/ams-log-1.png)
- **Step 2:** Go to the "Logs" tab.
![Image showing where the Logs button is](/images/ams-log-2.png)
- **Step 3:** Click the "Export Logs" button and wait until the log entry (highlighted in orange) changes state. The correct state is described in the next step.
![Image showing the "Export Logs" button being clicked](/images/ams-log-3.png)
- **Step 4:** When the process finishes, the orange clock icon will change to a checkmark icon, which will be green or gray. Sometimes a gear icon with two arrows may appear instead of the checkmark. All these states are valid. Click the three-dot icon and select the "Download" option.
![Image showing where to find the "Download" button](/images/ams-log-4.png)
- **Step 5:** Confirm the log download in the window that appears and wait for it to finish. The downloaded archive tagged with the export date is the log archive from the device.
![Image showing roughly what the downloaded log archive name will look like (example in the image: "2264_2026-11-01_17-30-05.zip")](/images/ams-log-5.png)