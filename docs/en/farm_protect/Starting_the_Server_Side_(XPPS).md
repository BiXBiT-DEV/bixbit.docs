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

## **Exchange scheme:**

```text
Miner → Farm Protect / agent → TLS (XPPS) → XPPS server → pool
```

One XPPS session is created for the proxy or agent. Within the session, separate connections to pools can be opened (Stratum, raw tunnels, and fee pools if the corresponding functions are enabled in the build).

## **Before starting, check:**

1. The program file is available for reading and execution.
2. For XPPS connections, a free TCP port is selected. The default is `4444`.
3. For the server API, a free TCP port is selected. The default is `4445`.
4. The required inbound connections are allowed in Windows Firewall and the external firewall.
5. If authorization is enabled, client credentials are prepared.
6. If the build uses a certificate from files (feature `partner`), the paths to the PEM certificate and private key files are correct.

## **Starting the Server Side (Windows):**

**Step 1:** Download the Farm Protect program from our website.

**Step 2:** Create a shortcut for the application.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-1-en.png)

**Step 3:** Right-click the created shortcut and find the "Properties" item.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-2-en.png)

**Step 4:** In the window that opens, find the "Target" field. At the very end, add the following: `--server`, then click the "Apply" button and then "OK".

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-3-en.png)

**Step 5:** Launch the shortcut. After launch, a console will open and the configuration file **"server.conf"** will appear. To open the folder with it immediately, press Win+R, enter `%appdata%\BiXBiT\FarmProtect\data` and press Enter. The file itself can be opened in any text editor, for example in "Notepad". In the configuration file you can configure:

| Field | Purpose | Default value |
| ------------------- | ---------------------------------------------------------------------- | --------------------- |
| `host` | Address on which the XPPS port is listened to | `0.0.0.0` |
| `port` | XPPS/TLS TCP port | `4444` |
| `api_port` | Server API TCP port | `4445` |
| `global_api` | If `true`, the API listens on `0.0.0.0`; otherwise only on `127.0.0.1` | `false` |
| `enabled_whitelist` | Enables pool and worker checking when the `whitelist` feature is present | `false` |
| `allowed_pools` | Exact URLs of allowed pools | `[]` |
| `allowed_workers` | Allowed worker accounts | `[]` |
| `auth` | List of `username` / `password` pairs when the `authorize` feature is present | `[]` |
| `is_anonymous` | Allows anonymous connections when the `authorize` feature is present | `true` in a new file |
| `fee` | Fee pool configuration when the `fee` feature is present | `[]` |
| `key_path` | Path to the PEM private key file when the `partner` feature is present | `""` |
| `cert_path` | Path to the PEM certificate file when the `partner` feature is present | `""` |
| `allow_user_raw` | Allows user raw pools when the `server-user-raw` feature is present | `false` |
| `log_dir` | Directory for `server.log`; `null` means the `logs` directory in the data directory | `null` |

::: info 
***Note:** By default, the program listens for all connections on port 4444, so it can be launched without additional configuration and used immediately.*
:::

::: info  
***Note:** There is an alternative method for starting the server side via the command line or PowerShell. In the directory with the executable file, run:*

```powershell
.\BiXBiT-FarmProtect.exe --server
```

*This action is equivalent to performing steps 1-4 of the main method.*  
:::

To stop the server side, close the console that opened when the program was launched with the `--server` key. To do this, press the `Ctrl+C` key combination in it.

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

::: info 
***Note!** It may take a few minutes for this message to appear*
:::

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-4-en.png)

**Method 2, only for BiXBiT firmware:**

**For WhatsMiner devices:**  

1. Go to the device web interface along the path: Miner → Miner Configuration, then open the Proxy subtab.
2. In the **"type"** field, select type **"Farm"**
3. Then fill in the fields:

- Host - proxy server address and port
- User - account name for authorization on the proxy server
- Password - account password for authorization on the proxy server

4. Click the **"Save&amp;Apply"** button
5. In the configuration file "server.conf", specify the xpps value (example address: 192.168.1.10:4444). Do not forget to save the changes made to the file, then launch FarmProtect.

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-5-en.png)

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

![WhatsMinerTool, Miner IP Management: Start IP 192.168.10.1, End IP 192.168.10.255, Add, отмеченный диапазон, OK (шаги 1–6)](/images/farm-protect-server-5-en.png)

After this, the proxy or device will check the server availability and, if everything is fine, will start working through it. If the server is unavailable or another error occurs, the program will output a message to the console or log.

# Important features

## Important configuration features

- Invalid JSON, an incorrect field type, or a missing required field stops the launch.
- Unknown fields are ignored.
- A missing or empty file leads to the creation of the default configuration.
- If a new configuration file cannot be written, the launch aborts.
- An existing valid file is read at startup but is not automatically overwritten.
- Changes to `host`, `port`, `api_port`, `global_api`, certificate, and `fee` require a restart.
- Changes to authorization, whitelist, and `allow_user_raw` made via the API apply to new sessions/connections.

## Client authorization

If the server is built with the `authorize` feature, the client is checked when an XPPS session is established.

- With `is_anonymous: true`, any user is allowed and the `auth` list is not checked.
- With `is_anonymous: false`, the server looks for an exact match of `username` and `password` with one `auth` entry.
- If `auth` is empty, the server cannot authorize the user and rejects the connection.
- Case and spaces matter.
- Clients without a username and password are also considered a user: they need an entry with empty strings if anonymous access is disabled.

Example:

```json
{
  "auth": [
    { "username": "farm01", "password": "change-this-password" }
  ],
  "is_anonymous": false
}
```

The credentials on the proxy side must match the server entry.

## Pool restriction (whitelist)

If the build contains the `whitelist` feature and `enabled_whitelist: true` is set in the configuration, the server checks:

1. Pool URL - exact match with `allowed_pools`.
2. Worker - the account before the first dot must match an element in `allowed_workers`.

URL comparison is exact: the scheme, host name case, and port matter. For example, `stratum+tcp://pool.example:3333` and `stratum+tls://pool.example:3333` are different addresses.

For worker `wallet.rig01`, the account `wallet` is checked. Therefore the entry `wallet` allows workers `wallet`, `wallet.rig01`, `wallet.rig02`, etc.

Example:

```json
{
  "enabled_whitelist": true,
  "allowed_pools": [
    "stratum+tcp://pool.example.com:3333",
    "stratum+tls://pool.example.com:443"
  ],
  "allowed_workers": [
    "wallet",
    "farm2wallet"
  ]
}
```

If the whitelist is enabled and the required URL or account is not in the list, the server will refuse to create the connection.

## Successful startup check

At startup, rely on the console and `server.log`.

Expected sequence:

1. `Start xpps server (...)` - launch begins.
2. Reading the configuration.
3. Opening `server.log`.
4. Starting the API.
5. Creating the TLS configuration.
6. `Bind XPPS server to <host>:<port>` - successful XPPS listener binding.
7. The server is waiting for client connections.

The API starts separately: an API port binding error alone does not stop the XPPS server. Therefore, the absence of the API does not necessarily mean that the XPPS port is unavailable.

When a client connects, the log may contain `Accept new client`, `Init xpps connection`, `It's proxy client` / `It's firmware proxy`, `Recv new connection`, or `Reconnect client`, then `Create new worker`.

## Common problems and errors

| Message / symptom | When it occurs | Consequence | What to check |
| --------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `Error run server: ...` | Error reading or parsing `server.conf` | Server does not start; process exits with code 4 | JSON syntax, field types, required fields, file permissions |
| `Config file is invalid, error: ...` | Configuration is corrupted or contains an incompatible value | Launch aborts | Fix JSON; verify fields with the supported build |
| `could not write config ...` | No permissions or cannot create/write the file | First launch does not complete | Directory permissions, disk availability, file lock |
| `Error xpps server handler: ...` | Failed to create TLS configuration, read certificate/key, or open XPPS port | XPPS listener stops; log then `Exit` | Certificate and key paths, PEM format, permissions, port occupancy |
| `Bind XPPS server to ...` absent | Server did not reach successful port binding | Clients cannot connect | Previous log lines, `host`, `port`, firewall |
| `Error accept new connection: ...` | Error accepting incoming TCP connection | Specific attempt not accepted; server continues accepting next | Network state and system resources |
| `Error tls accept ...` | TLS handshake failed | Client session closes before XPPS exchange | Client connects to correct port; TLS and certificate; client compatibility |
| `Error xpps init ...: Invalid xpps magic` | Client sent wrong protocol signature | Session closes | Ensure an XPPS client connects to the port, not a regular Stratum client |
| `Invalid xpps version` | XPPS client and server protocol versions incompatible | Session closes | Update client and server to compatible versions |
| `Reject client ...: Authorize config not set` | Authorization enabled but user list not configured | Client rejected | Fill `auth` or allow anonymous access if acceptable |
| `Reject client ...: Unauthorized` | Client username/password do not match `auth` | Session closes; client may retry | Check exact login/password match including case and spaces |
| `Pool URL not allowed` | Whitelist enabled, URL not in `allowed_pools` | Requested pool connection rejected; XPPS session itself may continue | Add exact URL with scheme and port |
| `Worker not allowed` | Worker not allowed by whitelist | Pool connection rejected | Add worker account to `allowed_workers` |
| `Algorithm not supported` | Algorithm not present in server build | Requested pool connection rejected | Use build with required algorithm |
| `User raw pools are not allowed` | Client requested user raw pool, feature/setting disallows | Raw connection rejected | Check feature `server-user-raw` and `allow_user_raw` |
| `Invalid pool uuid` / `Error code 1004` | Fee request contains UUID with no matching config | Fee connection not created | Check UUID and fee config algorithm |
| `Error code 1001` | Server failed to serialize fee config for client | Client session ends | Check fee config and server log |
| `Error code 1002` | Failed to send fee config to client | Session ends | Check connection and network errors |
| `Error code 1005` | Failed to process client message for fee pool | Connection closes | Check fee config and log messages |
| `Error on xpps worker ... run: ...` | Error processing XPPS session or its messages | Current session ends | Find preceding lines for same worker/client ID |
| `Error accept new connection` | System error accepting connection | Individual attempt fails | Check network; server continues accept loop |

### Client-side XProxy errors

Some problems are visible in the proxy log rather than the server log:

| Code | Meaning | Consequence |
| ------ | -------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| `5102` | Failed to parse the XPPS server URL | Connection to this address not attempted |
| `5104` | Failed to establish TCP connection or TLS handshake | Client tries next address if specified |
| `5111` | None of the servers responded | Client cannot establish XPPS session |
| `5112` | Failed to resolve server name or obtain suitable address | Connection attempt fails |
| `5113` | No valid session response received: different version, user rejection, close, or timeout | Client tries next address |
| `5114` | Server responded, session established | Informational success message |
| `3006` | XPPS server did not open raw connection | Raw tunnel not working |
| `3103` | XPPS server did not open Stratum connection | Pool connection not created |

## Step-by-step diagnostics

If the client does not connect:

1. Make sure the XPPS server process is running.
2. Check in `server.log` that `Bind XPPS server to ...` is present.
3. Compare the server address and port with the XPPS client settings.
4. Check inbound TCP port permission in Windows Defender Firewall and external firewall.
5. If a DNS name is used, check its resolution to an IP address.
6. Check TLS and XPPS version compatibility.
7. If rejection occurs after TLS is established, check `auth` / `is_anonymous`.
8. If the session is established but the pool is unavailable, check the build algorithms, URL, and whitelist.
9. Match server and client records by time and connection IDs.

If the server starts but the API is unavailable, check `api_port`, `global_api`, and the source address. With `global_api: false`, the API listens only on `127.0.0.1`, meaning it is not intended for remote access.

## Security and operational recommendations

- Do not expose the API externally unless necessary. `global_api` is disabled by default.
- Do not open the XPPS port to all networks if clients are on a restricted network.
- Use authorization if the server build supports `authorize`.
- Enable the whitelist only after filling in all required URLs and workers; otherwise valid connections will be rejected.
- Store the TLS private key with restricted permissions.
- Do not share `server.conf` and logs with outsiders: they may contain server addresses and diagnostic information.
- For diagnostics, save server and client logs for the same time interval.

## Limitations to keep in mind

- The server accepts only the XPPS protocol on `port`; a regular Stratum client is not an XPPS client.
- User checking is performed when the session is established, while pool and worker checks are performed when a pool connection is requested.
- TLS handshake and session header reading on the server side have no timeout in the described implementation. A client that established a TCP connection and sends nothing can hold the connection until it is closed.
- After the stop signal, the server does not wait for all sessions and pools to finish.
- The server side and individual capabilities require the corresponding build features; a configuration parameter does not activate code that is absent from the build.