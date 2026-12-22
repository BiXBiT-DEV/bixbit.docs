---
title: Starting the Server Side (XPPS)
seoTitle: Farm protect | XPPS | BiXBiT Docs
description: >-
  XPPS - the server side of the proxy allows you to create a remote node for
  connecting to pools in order to transmit data via TLS, reduce network load,
  and lower traffic consumption. Using an XPPS server eliminates the possibility
  of traffic theft during transmission from the client to the server. If you use
  a TLS pool and BiXBiT firmware on the device, traffic will be fully encrypted
  along the entire path, from the device to the pool.
order: 0
---
# Starting the Server Side (XPPS)

## **XPPS**

The server side of the proxy allows you to create a remote node for connecting to pools in order to transmit data via TLS, reduce network load, and lower traffic consumption. Using an XPPS server eliminates the possibility of traffic theft during transmission from the client to the server. If you use a TLS pool and BiXBiT firmware on the device, traffic will be fully encrypted along the entire path, from the device to the pool.

## **Starting the Server Side:**

**Step 1:** Download the Farm Protect program from our website.

**Step 2:** Create a shortcut for the application.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-1.png)

**Step 3:** Right-click the created shortcut and find the "Properties" item.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-2.png)

**Step 4:** In the window that opens, find the "Target" field. At the very end, add the following: `--server`, then click the "Apply" button and then "OK".

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-3.png)

**Step 5:** Launch the shortcut. After launch, a console will open and the configuration file **"server.conf"** will appear. To open the folder with it immediately, press Win+R, enter `%appdata%\BiXBiT\FarmProtect\data` and press Enter. The file itself can be opened in any text editor, for example in "Notepad". In the configuration file you can configure:

- `host: str` - IP address of the device running the program;
- `port: int` - port for connection.

***Note:** By default, the program listens for all connections on port 4444, so it can be launched without additional configuration and used immediately.*

**Step 6:** After starting the server side, specify the server IP address. This can be done in two ways.

**Method 1, suitable for any firmware:**  

1. Open the Farm Protect application without `--server`; to do this, you can simply launch the application itself, not the shortcut you created
2. Go to **"Settings"**
3. Click **"Remote servers"**
4. Click **"Add remote server"**
5. Then fill in all the fields:

- Server URL - proxy server address and port
- Username (optional) - account name for authorization on the proxy server
- Password (optional) - account password for authorization on the proxy server

6. After filling in all the data, click the **"Add server"** button

On successful addition of the server to the program, you will see the message shown in the screenshot; it means the server is active and working  
***Note!** It may take a few minutes for this message to appear*

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-4.png)

**Method 2, only for BiXBiT firmware:**

***Internal note!** If screenshots are needed for this method, they will be added later. At the time of writing the article, there was no access to the firmware version with FP; it reports error 505 when downloading the firmware. Also, I would double-check everything in the new user manual.*

**For WhatsMiner devices:**  

1. Go to the device web interface along the path: Miner → Miner Configuration, then open the Proxy subtab.
2. In the **"type"** field, select type **"Farm"**
3. Then fill in the fields:

- Host - proxy server address and port
- User - account name for authorization on the proxy server
- Password - account password for authorization on the proxy server

4. Click the **"Save&amp;Apply"** button
5. In the configuration file "server.conf", specify the xpps value (example address: 192.168.1.10:4444). Do not forget to save the changes made to the file, then launch FarmProtect.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-5.png)

After this, the proxy or device will check the server availability and, if everything is fine, will start working through it. If the server is unavailable or another error occurs, the program will output a message to the console or log.

**For AntMiner devices:**  

1. Go to the device web interface along the path: Settings, then open the Proxy subtab.
2. In the **"Proxy type"** field, select type **"Farm"**
3. Then fill in the fields:

- Host - proxy server address and port
- User - account name for authorization on the proxy server
- Password - account password for authorization on the proxy server

4. Click the **"Save"** button
5. In the configuration file "server.conf", specify the xpps value (example address: 192.168.1.10:4444). Do not forget to save the changes made to the file, then launch FarmProtect.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-5.png)

After this, the proxy or device will check the server availability and, if everything is fine, will start working through it. If the server is unavailable or another error occurs, the program will output a message to the console or log.