---
title: Initial Setup and Configuration
seoTitle: Farm protect | Initial Setup and Configuration Farm protect| BiXBiT Docs
description: Initial Setup and Configuration
order: 1
---
# Initial Setup and Configuration

## Registration Form and Connection Type Selection

When you launch the client side for the first time, a registration form opens. In addition to the email field, it has a **Connection** field. Here you can immediately select the connection type that all Farm Protect traffic will go through.

This matters on first launch: in some cases, registration may fail if the selected connection type does not work for you.

There are three connection types:

1. **Without a remote server (direct).** The connection goes directly through pools.
2. **BiXBiT servers.** Our own servers. If selected, all traffic goes through them. Note that this method may charge a usage fee, similar to the dev fee in our firmware. The fee is charged from devices connected to Farm Protect.
3. **Custom server.** Use your own server. After selecting it, you will be asked to enter the server URL, login, and password.

::: info
**Note!** After registration, once you log in to Farm Protect, you can change the connection type. To do this, go to **Settings -> Remote servers**, find the server in the table, and either delete it (trash can icon) or edit it (pencil icon). You can also add multiple remote servers. The higher a server is in the table, the higher its priority.
:::

## `proxy.conf` File

The configuration is stored in JSON. If the file is missing or empty, the application creates the default configuration. On startup, the file is read, normalized, and written back. Therefore, the Windows account needs write permissions.

Main top-level fields:

| Field | Type | Purpose |
| ---------------------- | ---------------- | ------------------------------------------------------------------------------- |
| `api_port` | number | Local API port; default is `8082` |
| `xpps_configs` | object | Lists of XPPS servers for user pools and fee/AMS channels |
| `proxies` | array | Proxy configurations by algorithm |
| `log_dir` | string or `null` | Log directory; `null` means the standard `logs` directory in the data directory |
| `sv2_authority_secret` | string | Stratum V2 secret key, if the feature is enabled |

## Configuration Example

The example illustrates the structure of two proxies and two BTC pools. Replace the addresses, ports, and credentials with your pool's values. This is a structure example, not a ready configuration for connecting to a real pool.

```json
{
  "api_port": 8082,
  "xpps_configs": {
    "user_pools": [],
    "devfee_pools": [],
    "userfee_pools": [],
    "hotelfee_pools": [],
    "ams_pools": []
  },
  "proxies": [
    {
      "algorithm": "SHA256d",
      "pools": [
        {
          "url": "stratum+tcp://btc.pool.example:3333",
          "port": 3333
        },
        {
          "url": "stratum+tls://btc-backup.pool.example:443",
          "port": 3334
        }
      ]
    },
    {
      "algorithm": "Scrypt",
      "pools": [
        {
          "url": "stratum+tcp://ltc.pool.example:4444",
          "port": 4444
        }
      ]
    }
  ],
  "log_dir": null
}
```

## Pool Configuration

Each object in `proxies` contains:

- `algorithm` - algorithm: `SHA256d`, `Scrypt`, `Equihash`, `KHeavyHash`, `Ethash`, or `UserRaw`;
::: info 
**Note!** Depending on the supplied build, some of the algorithms listed above may be unavailable.
:::
- `pools` - list of pools;
- `difficulty` - optional difficulty configuration, if the build contains `difficulty-config`.

Each pool contains `url` and `port`. The URL must match the pool protocol, for example `stratum+tcp://...` or `stratum+tls://...`. The port is the local port to which devices connect to Farm Protect for this pool. Proxy listen addresses are not specified in the configuration: the documentation specifies `0.0.0.0` for IPv4.

Make sure that:

- the pool address and port are entered without typos;
- the local Farm Protect port is not occupied by another application;
- Windows Firewall allows the required inbound connections from miners;
- the pool supports the selected algorithm and protocol;
- the account/worker and password sent by the device are correct for your pool.

## XPPS

If `xpps_configs.user_pools` is empty, the proxy connects to user pools directly. If this list contains servers, user pools work through XPPS; there is no direct fallback connection when XPPS is unavailable.

The XPPS address is specified as `host:port`, without `https://` or another scheme. The connection to XPPS uses TLS. The `username` and `password` fields may be empty if the server does not require authorization, but the specific rules are determined by the XPPS server settings.

Lists:

- `user_pools` - servers for user pools;
- `devfee_pools` - dev fee servers;
- `userfee_pools` - user fee servers;
- `hotelfee_pools` - hotel fee servers;
- `ams_pools` - AMS servers.

If multiple XPPS servers are specified, the program tries to connect to them in turn. After a connection is lost, retries are performed; after three failed attempts, the next server in the list is selected. The retry interval is 5 seconds.

## Changing the Configuration

The configuration can be changed via WebGUI and the local API. Some changes take effect after the application/proxy is restarted. In particular, a new `api_port` starts being used on the next launch. New XPPS servers added via the API are accepted after `app.reboot` or the next start.

Before manual editing:

1. Stop Farm Protect.
2. Make a backup copy of the JSON file.
3. Change only known fields and keep the JSON valid.
4. Start Farm Protect and check the log.

Do not edit the configuration while the application is running: the application saves the configuration on startup and on changes.

## Local API

The local API is a separate TCP interface on `api_port` (default 8082), listening on `0.0.0.0`. It is not protected by TLS or a password: any client with network access to the port can call commands, including configuration modification commands. Restrict access with a Windows Defender Firewall rule and do not publish this port to the Internet.

The request format is a single JSON line with a newline, for example:

```json
{"command":"pool.info","params":{"coin":"BTC","args":"1"}}
```

The response has `status`:

- `S` - success; data may be in `value`;
- `E` - error; the error text is in `value`.

For proxy commands, the `coin` parameter specifies the algorithm:

- `BTC` - SHA256d;
- `LTC` - Scrypt;
- `ZEC` - Equihash;
- `KAS` - KHeavyHash;
- `ETC` or `ETH` - Ethash;
- `RAW` - UserRaw.

The local API accepts one JSON line per TCP connection and closes the connection after the response. If the full line is not received within 10 seconds, the connection is closed without a response.