---
title: >-
  Description and recommendations for errors that may occur when working with
  Farm Protect
seoTitle: Farm protect | Error codes Farm protect | BiXBiT Docs
description: >-
  Description and recommendations for errors that may occur when working with
  Farm Protect
order: 0
---
# Description and recommendations for errors that may occur when working with Farm Protect

## How to read logs

Main logs:

- `proxy.log` - application, proxy, devices, pools, and XPPS client startup;
- `api.log` - local API;
- `server.log` - XPPS server, if the application is started with `--server`.

Usually the log contains date/time, subsystem name, level (`ERROR`, `WARN`, `INFO`, `DEBUG`), and message.

Levels:

- **ERROR** - operation failed or connection ended with an error;
- **WARN** - warning; operation may continue;
- **INFO** - informational event;
- **DEBUG** - details for developers.

## Startup and configuration errors

| Message | When it occurs | Consequence | What to do |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `Error parse arguments: Unknown argument '...'` | An unknown command-line key is passed or appears in object properties | Program does not start; exit code 1 | Remove the unsupported key |
| `Config path not found` | `--config` is used without a path | Launch aborts; exit code 1 | Specify a path after `--config` |
| `Log directory not found` | `--log-dir` is passed without a value | Launch aborts | Specify a directory after the key |
| `Error create tokio runtime: ...` | Failed to create the application runtime | Program does not start; exit code 2 | Restart the application; if repeated, save the console output and check system limits |
| `Error run app: Config file is invalid, error: ...` | JSON is syntactically invalid, a field has the wrong type, a required field is missing, or an unknown algorithm is specified | Application does not start; exit code 3 | Restore the backup or fix the JSON; check field names and types |
| `Could not write config <path>: ...` | No write permissions, the file is read-only, or the directory cannot be created | Application does not start | Give the Windows user write permission; check file attributes and disk availability |
| `API error: <error>` | Local API port is occupied or cannot be opened | Proxy startup stops; application saves statistics and stops proxy operation | Free `api_port` or change it in the configuration; the new port applies on the next launch |
| `Algorithm <name> is not in this build` | Configuration or request requires an algorithm not included in the EXE | Proxy for this algorithm does not start or the API command fails | The current build does not work with the required algorithm, or remove the corresponding configuration |
| `Invalid sv2_authority_secret ... temporary key is used` | Stratum V2 secret key in the configuration is incorrect | Application uses a temporary key; on restart the key may change | Fix the value or remove the field so the program creates a new correct key |

## XPPS and network errors

| Code/message | When it occurs | Consequence | Recommendations |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------ | --------------------------------------------------------------------------- |
| `5102` - XPPS URL parsing error | `url` has an invalid format, for example a scheme was added | XPPS server does not connect | Use `host:port` without `https://`/`stratum://` |
| `5104` - error connecting to XPPS address | TCP connect or TLS handshake failed | Program tries the next address/server | Check DNS, port, firewall, certificate, and server availability |
| `5112` - name not resolved or no address | DNS returned no address or IPv6 is not supported by the build | Connection attempt fails | Check DNS and use an available address; IPv6 requires a build with `ipv6` |
| `5113` - no XPPS session | Incompatible version, user rejection, connection closed, or no response within 10 seconds | Current attempt does not create a session; the next address is tried | Check version compatibility, credentials, and XPPS availability |
| `5109` - XPPS connection error | Established connection broke | Reconnection is performed | Check network stability and the XPPS log |
| `1002` - fee configurations not sent | I/O error transmitting fee configurations to the XPPS client | XPPS session stops | Check the network and XPPS server |
| `1003` - fee connection UUID is not UTF-8 | Server received an invalid fee connection identifier | Client receives a rejection | Check the fee configuration on the XPPS server |
| `1005` - client message for fee pool not processed | Invalid or unprocessable message in the fee session | Connection closes | Check client and server compatibility; save the log |

## Device and raw client errors

| Code | When it occurs | Consequence | What to check |
| ------ | ---------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------ |
| `2007` | Failed to open a raw pool for a raw client | Raw client connection ends with an error | Raw pool address, network availability, XPPS settings |
| `2008` | Error reading data from the firmware agent | Raw session may end | Connection stability with the agent and its log |
| `2009` | Failed to read the agent XPPS message | Agent session processing is disrupted | Agent and XPPS compatibility, network exchange |
| `2010` | Agent data not sent to the pool | Device traffic does not reach the pool | Pool and network state |
| `2011` | Pool response/data cannot be converted to an XPPS message | Pool response processing ends with an error | Pool protocol and compatibility |
| `2012` | Pool data not sent to the agent | Agent does not receive pool data | Network and agent connection |
| `2001` | Fee pool unavailable to the device (see fee context in the log) | Switching to fee may not occur | Fee pool and XPPS availability |

## Raw pool errors

| Code | When it occurs | Consequence |
| ------ | ------------------------------------------------------------------ | ----------------------------------- |
| `3002` | Failed to establish a connection to the raw pool directly or via PC | Raw pool does not open |
| `3003` | Error on an already open raw connection | Connection closes |
| `3005` | Error reading from the raw pool | Raw connection ends |
| `3006` | XPPS server did not open a raw connection | Raw pool request ends with an error |

## Stratum pool errors

| Code | When it occurs | Consequence |
| ------ | --------------------------------------------------------------- | -------------------------------------------------------- |
| `3101` | Failed to connect to the Stratum pool directly | Connection to the pool not created |
| `3102` | Error on an established pool connection | Connection closes |
| `3103` | XPPS did not open a pool connection | Device does not get a working connection through this pool |
| `3104` | Failed to process an XPPS message for the pool or a Stratum response | Connection processing ends with an error |

After `3101`/`3102`, check host and port availability, URL type (`stratum+tcp`/`stratum+tls`), network rules, and pool state.

## Fee pool errors

| Code | When it occurs | Consequence |
| ------ | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `5002` | XPPS server did not open the fee pool | Switching to the fee pool is not performed |
| `5004` | Fee pool responded with an error | Fee request rejected; detailed response text may be absent from the log |
| `5006` | Device cannot be moved to the fee pool or returned to the user pool because the pool is not ready | Switching not performed |

## Local API errors

| Text | Cause | Result |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------- |
| `Invalid JSON` | Invalid JSON, missing string `command`, wrong `coin` field, or unknown coin algorithm | Response with status `E` |
| `Invalid command` | Command does not exist | Response with status `E` |
| `Internal error: <text>` | Error in a command modifying the application/configuration | Change not performed; response `E` |
| `Internal error: unexpected error "..."` | Invalid arguments, object not found, timeout, or another internal error | Response `E` |

Additional transport-level cases:

- if the request line is not completed within 10 seconds, the connection closes without a response;
- if input data is not UTF-8, the request is dropped without a response;
- if the client closed the connection before the full line, the response is not sent;
- one connection serves one request.

## WebGUI and update errors

| Message/situation | Cause | Consequence and actions |
| ------------------------------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| WebView/window error | Failed to create the window, icon, or system WebView | Application terminates; check WebView2 availability and console output |
| Second instance, exit code 4 | Another copy of the desktop application is already running | New copy terminates, existing window is activated |
| `Error download <host>/<path>: ...` | No network, link expired, wrong file size, disk error, or server refused | Update not installed; current version continues working |
| `Error start ... as an administrator` | UAC request declined or updater did not start | Update not installed; retry later and confirm UAC if you trust the update |
| `Update failed: ...` | Error at any update stage | Detailed cause is in the log; do not repeatedly interrupt the process while it is active |

## Log writing errors

Messages like `No log files: ...` mean that the application could not find/create the logs directory or open the file. `Couldn't write to file: 'Proxy' ...` means a write error. Check directory permissions, free space, file lock by another process, and disk availability. Some startup errors occur before logs are opened and are therefore visible only in the console.