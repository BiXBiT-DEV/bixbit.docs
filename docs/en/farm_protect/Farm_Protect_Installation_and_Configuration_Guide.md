---
title: Instructions for Installing and Configuring the Client Side of Farm Protect
seoTitle: >-
  Farm protect | Instructions for Installing and Configuring the Client Side of
  Farm Protect | BiXBiT Docs
description: Instructions for Installing and Configuring the Client Side of Farm Protect
order: 1
---
# Instructions for Installing and Configuring the Client Side of Farm Protect

::: info  

## ***System Requirements***

*Farm Protect requires 1 CPU core, 512 MB of RAM, and 1 GB of storage. As devices are connected, requirements increase: the more devices connected, the more CPU and RAM resources are required. Also, to run the program, you must have the [Microsoft Visual C++ Redistributable](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-180) library installed (2015–2022)*
:::   

## **Farm Protect: Starting the Client Side**

In this option, traffic is saved but not encrypted. If your goal is traffic encryption, go straight to the section «[Starting the Server Side (XPPS)](/farm_protect/Starting_the_Server_Side_(XPPS).html)».

### **First Launch**

**Step 1:** Download the Farm Protect program from our website.

**Step 2:** Launch the program. You will be asked to enter an email to register an account, review the privacy policy, and select a connection type. The connection types are described just below; be sure to review them before registering. Review the policy and check the consent checkbox. Then enter your email and click the "Send verification code" button. A confirmation code will be sent to your email. Enter it in the "Verification code" field and click the registration confirmation button.

### Connection type selection

On the first launch of the client side, the registration form opens. In addition to the email field, it contains a **"Connection"** field. There you can immediately select the connection type through which all Farm Protect traffic will be routed.

This matters on first launch: in some cases, registration may fail if the selected connection type does not work for you.

Three connection methods are available:

1. **Without a remote server (direct).** The connection goes directly to the BiXBiT authorization server.
![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/modal-fp-no-server-en.png)
2. **BiXBiT proxy servers.** Our own servers through which traffic is routed to the authorization server. If you select this connection type, all Farm Protect traffic will pass through them, including after signing in to Farm Protect. Note that using this method may incur a fee based on the dev fee principle in our firmware. The fee is charged for devices connected to Farm Protect. If necessary, these servers can be disabled or changed after signing in to Farm Protect. See the note below for details.
![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/modal-fp-bixbit-server-en.png)
3. **Custom server.** Select your server through which the connection to the authorization server and subsequent traffic after signing in to Farm Protect will go. After selecting this option, specify the server URL, login, and password.
![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/modal-fp-your-server-en.png)

::: info
**Note!** After registration and signing in to Farm Protect, the connection type can be changed. To do this, go to **Settings → Remote servers**, find the server in the table, and delete it (trash icon) or edit it (pencil icon). You can also add multiple remote servers. The higher the server in the table, the higher its priority.
:::

::: info     
***Note!** At this stage you can also immediately select the desired connection type. If you are not yet sure about your choice, leave the "Connection" field at default.* More details about this field are described [here.](/farm_protect/configuration_fp.html#registration-form-and-connection-type-selection)  
::: 

::: info  
**Note!** The program can be launched in several modes. To do this, open PowerShell or `cmd.exe`, go to the directory with the Farm Protect program file, and run the command with one of the selected keys.

Supported keys:

| Key | Purpose | Notes |
| ----------------------- | ----------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `--config <path>` | Use the specified configuration file instead of the standard `proxy.conf` (or `server.conf` in server mode) | The file is read and written by the application. The path is required |
| `--log-dir <directory>` | Set the log files directory | Takes precedence over `log_dir` from the configuration |
| `--server` | Start the XPPS server instead of the PC proxy | Only for builds with the `server` feature; uses `server.conf` |

Examples:

```powershell
# Normal launch with default settings
.\FarmProtect.exe

# Launch with a separate configuration file
.\FarmProtect.exe --config "D:\Farm Protect\settings\proxy.conf"

# Launch with a separate log directory
.\FarmProtect.exe --log-dir "D:\Farm Protect\logs"

# Launch the XPPS server (if the EXE is built with the server feature)
.\FarmProtect.exe --server

# XPPS server with a separate configuration and log directory
.\FarmProtect.exe --server --config "D:\Farm protect\server.conf" --log-dir "D:\Farm Protect\server-logs"
```

**Do not pass** `--server` **for normal proxy mode.** This key switches the program to the server role. The detailed purpose of this flag is described in the section. «[Starting the Server Side (XPPS)](/farm_protect/Starting_the_Server_Side_(XPPS).html)»

:::

### **Instructions for Adding Auto Pools:**

Auto pools are a feature that works only with BiXBiT firmware. It allows you to set the IP address of the client or server proxy in the device settings, after which the device switches to "global proxy" mode. In this mode, the device proxies AMS traffic and all its pools through the specified address. If you do not have BiXBiT firmware or do not have a proxy server, this method is not suitable for you. In this case, proceed to the instruction «[Instructions for Adding Pools for Proxying](/farm_protect/Farm_Protect_Installation_and_Configuration_Guide.html#instructions-for-adding-your-own-pools-for-proxying)».

After specifying the IP address, adding and configuring pools on the device happens automatically. Auto pools are used only for global proxying and are not suitable for direct connection. In essence, they are identical to regular pools except for this limitation. Below is a step-by-step guide to get auto pools working.

#### **For WhatsMiner devices:**

**Step 1:** Install the current version of [BiXBiT](https://bixbit.io/firmwares) firmware if you haven't done so yet. The firmware installation instructions are [here.](/installing_and_updating_bixbit_firmware/whatsminer.html)

**Step 2:** Go to the device web interface along the path: Miner → Miner Configuration, then open the Proxy subtab.

**Step 3:** In the "type" field, select type "Farm"  

**Step 4:** Then fill in the fields:  

- Host - proxy server address and port (as the port, you must always specify 25565)
- User - account name for authorization on the proxy server
- Password - account password for authorization on the proxy server

**Step 5:** Click the **"Save&amp;Apply"** button

After that, once you open the Farm Protect application, in the "Devices" tab you should see that in the **"Auto devices"** subtab a device has appeared with the status **"Active"**

**For AntMiner devices:**

**Step 1:** Install the current version of [BiXBiT](https://bixbit.io/firmwares) firmware if you haven't done so yet. The firmware installation instructions are [here.](/installing_and_updating_bixbit_firmware/antminer.html)  
**Step 2:** Go to the device web interface along the path: Settings, then open the Proxy subtab.  
**Step 3:** In the "Proxy type" field, select type "Farm"  
**Step 4:** Then fill in the fields:

- Host - proxy server address and port (as the port, you must always specify 25565)
- User - account name for authorization on the proxy server
- Password - account password for authorization on the proxy server

**Step 5:** Click the "Save" button

After that, once you open the Farm Protect application, in the "Devices" tab you should see that in the **"Auto devices"** subtab a device has appeared with the status **"Active"**

### **Instructions for Adding Your Own Pools for Proxying:**

**Step 1:** In the Farm Protect program, go to the "Pools" tab

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-1-en.png)

**Step 2:** Click the "Add Pool" button

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-2-en.png)

**Step 3:** After clicking the button, a window will open where you need to fill in each field:

::: warning  
***Attention!** The data provided in this step are approximate and non-working; do not use them in practice.*
:::

1. Pool URL - Here you need to enter the pool that needs to be proxied
2. Proxy Port - the local machine port through which devices connect to the proxy, and the proxy redirects them to the desired pool. In most cases, the required port number is specified after the ":" character in the address of the pool itself or the local proxy server. For example, if your pool is "stratum+tcp://mining-pool-02.com:4444", you need to enter 4444 in this field.
3. Pool algorithm - the proxy itself determines which algorithm the pool belongs to when you click the determine algorithm button, but if determination fails, the algorithm can be selected manually.

Below is a screenshot of an example of filling in these fields; after filling in all the data, click the "Add Pool" button:

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-3-en.png)

**Step 4:** After adding the pool, make sure the pool is currently working; this information can be seen in the pools table in the **"Status"** column, where the status should be **"Working"**  

::: info 
***Note!** Immediately after adding the pool, you need to wait a couple of minutes before the status changes to "Working". If the status does not update for more than 10 minutes, double-check that you entered the correct data from the previous step, and if everything is correct, contact technical support.*
:::

**Step 5:** Then click the **"Connect"** button

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-4-en.png)

**Step 6:** Then a window will open with many addresses; here you need to choose any address, taking into account only whether your firmware supports TLS. If the firmware supports TLS, we always recommend choosing it. Below are the differences between TLS and TCP:

- TCP - connection option without encrypting traffic from the device to the proxy within the local network.
- TLS - connection option for the device to the proxy using traffic encryption within the local network.

Click the copy icon for any of the suggested addresses.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-5-en.png)

**Step 7:** Depending on the device type, go along the following path in the device web interface: 

::: warning  
***Attention!** BiXBiT firmware is used as an example; with other firmware, you will need to find the tab where you change pools yourself and specify the address we copied from Farm Protect in the previous step as the pool URL. The pool worker and password remain the same as those you use on the pool you proxied.*
:::

**WhatsMiner:**  
**1)** Go along the following tab path: Configuration → Miner Configuration  
**2)** Select the Pool subtab, there in the Pool X field paste the address you copied from Farm Protect. Enter Worker X and password X exactly the same as those used on the pool you proxied.  

::: info  
***Note!** If the device does not appear in this tab, then most likely the address you copied from step 6 may not be working. Try choosing another address from those suggested. If none of the addresses work and you entered all data correctly, contact technical support.*
:::

**Antminer:**  
**1)** Go to the following tab: Settings  
**2)** In the Pool X field, paste the address you copied from Farm Protect. Enter Worker X and password X exactly the same as those used on the pool you proxied.  

After that, in the "Devices" tab a device should appear with the status "Active"; this means you did everything correctly and everything works without problems.

::: info  
***Note!** If the device does not appear in this tab, then most likely the address you copied from step 6 may not be working. Try choosing another address from those suggested. If none of the addresses work and you entered all data correctly, contact technical support.*
:::

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-6-en.png)