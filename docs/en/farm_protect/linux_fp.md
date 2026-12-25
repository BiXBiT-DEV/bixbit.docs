---
title: Running Farm Protect and the XPPS Server on Linux
seoTitle: >-
  Farm protect | Linux | Running Farm Protect and the XPPS Server on Linux |
  BiXBiT Docs
description: Running Farm Protect and the XPPS Server on Linux
order: 0
---
# Running Farm Protect and the XPPS Server on Linux

## Purpose and Scope

On Linux, Farm Protect runs as a regular executable from the terminal. The XPPS server is a separate mode of the same application, enabled with the `--server` argument. The server accepts secure TLS XPPS connections and, on its own behalf, establishes connections to pools.

```text
Device → Farm Protect / agent → TLS (XPPS) → XPPS server → pool
```
This instruction applies to Linux systems with systemd and to manual launch from a shell. The exact binary file name depends on the supplied build: below, `<FILE_NAME>` is used instead.

Preparation

1. Obtain the Linux build of Farm Protect matching the server architecture and platform (for example, x86_64 or ARM64). Use the executable built for your system.
2. Unpack the distribution into a separate directory, for example `/opt/xproxy`.
3. Make sure the file has execute permission.
4. Prepare the `server.conf` configuration if you need to change the default values.
5. Check the availability of the XPPS TCP ports (`4444` by default) and API (`4445` by default).
6. If the `partner` feature is used, prepare the PEM certificate and private key and specify their paths in the configuration.

Example directory setup:

```bash
sudo install -d -o root -g root -m 0755 /opt/xproxy
sudo install -d -o xproxy -g xproxy -m 0750 /var/log/xproxy
sudo install -d -o xproxy -g xproxy -m 0750 /var/lib/xproxy
```

Commands to create the `xproxy` user (if it does not exist yet):

```bash
sudo useradd --system --home-dir /var/lib/xproxy \
  --shell /usr/sbin/nologin xproxy
```

If the user already exists, you do not need to run `useradd` again. Directories and permissions can be adapted to your organization's policy.

## Execute Permission

Go to the program directory and check the file:

```bash
cd /opt/xproxy
ls -l
file ./<FILE_NAME>
```

If the file lacks the execute bit:

```bash
sudo chmod 0755 ./<FILE_NAME>
```

Run the file as a separate unprivileged user if the application does not need system privileges. Do not use `chmod 777`: it grants excessive permissions.

## Manual Launch of the XPPS Server

### Launch with Default Configuration

```bash
cd /opt/xproxy
./<FILE_NAME> --server
```

The server uses `server.conf` from the application data directory. If the file is missing or empty, the application creates a default configuration. The actual data directory depends on the environment and build implementation; for predictable placement, it is recommended to specify the configuration file explicitly.

### Launch with an Explicit Configuration Path

```bash
./<FILE_NAME> --server --config /etc/xproxy/server.conf
```

When `--config` is used, the server reads the specified file. The `server.conf` configuration in the standard data directory is not read or updated in this case.

### Launch with a Separate Log Directory

```bash
./<FILE_NAME> --server --log-dir /var/log/xproxy
```

`--log-dir` sets the directory for `server.log` and takes precedence over `log_dir` from the configuration.

### Combined Launch

```bash
./<FILE_NAME> --server \
  --config /etc/xproxy/server.conf \
  --log-dir /var/log/xproxy
```

The `--server`, `--config`, and `--log-dir` options set the server mode, configuration file, and log directory respectively.

## Configuration and Network Ports

The XPPS server uses the JSON file `server.conf`. Main default values:

| Parameter | Default value | Purpose |
| ------------ | ---------------------: | ------------------------------------------ |
| `host` | `0.0.0.0` | XPPS listen address |
| `port` | `4444` | XPPS/TLS TCP port |
| `api_port` | `4445` | API TCP port |
| `global_api` | `false` | When `false`, the API listens only on `127.0.0.1` |
| `log_dir` | `null` | `logs` directory in the data directory |

Other fields, including `auth`, `is_anonymous`, `enabled_whitelist`, `allowed_pools`, `allowed_workers`, `fee`, `key_path`, and `cert_path`, are described here.

Do not expose the API externally unless necessary. If `global_api` is disabled, remote API access is not provided. For external access to the XPPS port, allow inbound connections only from trusted networks or client addresses.

## Checking Ports and Firewall

Check whether the process is listening on the port:

```bash
sudo ss -ltnp | grep -E ':4444|:4445'
```

Check port availability from another machine:

```bash
nc -vz <SERVER_ADDRESS> 4444
```

This check confirms only TCP port availability. It does not verify TLS handshake success, the XPPS protocol, authorization, or pool connection.

### UFW

If UFW is used on the server, here is an example of allowing the XPPS port only from a trusted network:

```bash
sudo ufw allow from <TRUSTED_NETWORK_OR_IP> to any port 4444 proto tcp
sudo ufw status
```

Do not expose API port `4445` externally unless required and covered by a secure access scheme.

### firewalld

For systems with firewalld, you can add a rule for a trusted source:

```bash
sudo firewall-cmd --permanent \
  --add-rich-rule='rule family="ipv4" source address="<TRUSTED_NETWORK_OR_IP>" port port="4444" protocol="tcp" accept'
sudo firewall-cmd --reload
```

Firewall commands depend on the distribution and filtering mechanism. Also consider cloud firewall, router, and network infrastructure rules.

## Running as a systemd Service

systemd is convenient for permanent operation. Before creating the service, check the exact executable file name and the `xproxy` user's permissions for the configuration, logs, and required resources.

Create `/etc/systemd/system/xproxy-xpps.service`:

```ini
[Unit]
Description=XProxy XPPS Server
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=xproxy
Group=xproxy
WorkingDirectory=/opt/xproxy
ExecStart=/opt/xproxy/<FILE_NAME> --server --config /etc/xproxy/server.conf --log-dir /var/log/xproxy
Restart=on-failure
RestartSec=5
NoNewPrivileges=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
```

Replace `<FILE_NAME>` with the actual binary file name. Make sure `/etc/xproxy/server.conf` exists and is readable by the service user, and that `/var/log/xproxy` is writable.

Reload the unit file and start the service:

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now xproxy-xpps.service
```

Check status:

```bash
sudo systemctl status xproxy-xpps.service
```

View the systemd log:

```bash
sudo journalctl -u xproxy-xpps.service -n 100 --no-pager
sudo journalctl -u xproxy-xpps.service -f
```

Restart after changing the configuration:

```bash
sudo systemctl restart xproxy-xpps.service
```

Stop and disable autostart:

```bash
sudo systemctl stop xproxy-xpps.service
sudo systemctl disable xproxy-xpps.service
```

The systemd service restarts the process on failure according to `Restart=on-failure`. If the configuration contains a permanent error, the process may restart repeatedly; in that case, fix the cause first and then restart the service.

## Manual Stop

During manual launch, press `Ctrl+C`. On Unix systems, the server also handles `SIGTERM`, so it can be stopped with the standard signal:

```bash
kill -TERM <PID>
```

For a systemd service, use `systemctl stop`, not `kill -9`. On receiving the signal, the server stops accepting new connections and terminates the process, but does not wait for all active sessions and pool connections to close.

## Logs

With `--log-dir /var/log/xproxy` specified, the main server log file is `server.log` in that directory. Check:

```bash
sudo ls -lah /var/log/xproxy
sudo tail -n 100 /var/log/xproxy/server.log
sudo tail -f /var/log/xproxy/server.log
```

If the log is not created, check the owner and directory permissions:

```bash
sudo namei -l /var/log/xproxy
sudo -u xproxy test -w /var/log/xproxy && echo "Directory is writable"
```

When launched via systemd, diagnostic messages are also available via `journalctl`.

## Common Linux Issues

| Problem / message | When it occurs | Consequence | What to do |
| ------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------ |
| `Permission denied` on launch | The file lacks the execute bit or the directory is inaccessible | The program does not start | Check `ls -l`, `chmod 0755`, directory permissions |
| `Exec format error` | The binary was built for a different architecture or OS | Linux cannot execute the file | Check `file`, `uname -m`; obtain the matching build |
| `No such file or directory`, although the file exists | Loader/interpreter not found or incorrect path in the unit file | The process does not start | Check `file`, dependencies, and `ExecStart`; use absolute paths |
| `Address already in use` | The XPPS or API port is already occupied by another process | The corresponding listener does not start | `ss -ltnp`; stop the conflicting process or change the port |
| `Permission denied` on bind | A privileged port was selected or OS restrictions apply | The listener cannot bind to the port | Use a port above 1024 or configure the required privileges deliberately |
| `Error xpps server handler` | Failed to create the TLS configuration, read the key/certificate, or open the port | The XPPS listener stops | Check the PEM files, paths, permissions, and port |
| `could not write config` | No permissions for the configuration directory when creating the default file | First launch aborts | Specify an accessible `--config` or fix directory permissions |
| `server.log` is not created | No write permission to the log directory | File logging is absent | Check the owner and access mode of `log_dir`/`--log-dir` |
| systemd service restarts constantly | The process exits with an error and `Restart=on-failure` is enabled | Repeated launch attempts | `journalctl -u xproxy-xpps.service`; fix the root error |
| The service runs but clients do not connect | Firewall, incorrect `host`/port, routing, or DNS | The XPPS session is not established | Check `ss`, `nc`, firewall rules, and client settings |
| TCP is available but the XPPS session closes | TLS, XPPS version, protocol signature, or authorization mismatch | The client cannot establish a session | Check `Error tls accept`, `Invalid xpps magic`, `Invalid xpps version`, `Unauthorized` |
| `Pool URL not allowed` | Whitelist is enabled and the URL is not in the list | Pool connection is rejected | Compare the exact URL in `allowed_pools` |
| `Worker not allowed` | Worker is not allowed by the whitelist | Pool connection is rejected | Check `allowed_workers` |
| `Algorithm not supported` | The algorithm is not supported by the current build | Pool connection is not created | Use a build with the required algorithm |

## Step-by-Step Diagnostics

If the service does not start:

```bash
sudo systemctl status xproxy-xpps.service
sudo journalctl -u xproxy-xpps.service -b -n 200 --no-pager
```

If the process is running but the port is unavailable:

```bash
sudo ss -ltnp
nc -vz <SERVER_ADDRESS> 4444
```

If the TCP connection is established but the XPPS session is not created:

1. Check TLS errors in `server.log`.
2. Make sure the client and server support the same XPPS version.
3. Check `auth` and `is_anonymous`.
4. Match the client time and address in the server and client logs.
5. If the XPPS session is established but the pool is unavailable, check the algorithm, URL, and whitelist.

If the API does not work, check `api_port` and `global_api` separately. With `global_api: false`, the API listens only on loopback (`127.0.0.1`), so access from another computer will not work.

## Updating the Binary File

Before replacing the executable file:

1. Back up the current binary file and `server.conf`.
2. Stop the service: `sudo systemctl stop xproxy-xpps.service`.
3. Install the new Linux build for the matching architecture.
4. Check execute permissions and owner.
5. Start the service: `sudo systemctl start xproxy-xpps.service`.
6. Check `systemctl status` and the logs.

Do not replace the configuration automatically if fields changed in the new version: first review the documentation for that specific version.

## Security

- Run the server as a separate system user without interactive login.
- Restrict access to `server.conf`, the TLS key, and logs.
- Do not use `chmod 777`.
- Do not expose the API port externally unless necessary.
- Restrict the XPPS port to trusted networks on both the host and external firewall.
- Do not run the service as `root` unless required by the chosen configuration.
- Do not put passwords in the command line or public logs.
- After updating, verify the actual launch and XPPS client compatibility.

## Notes and Limitations

- XPPS server mode is available only in a build containing the `server` feature. The `--server` argument does not add missing functionality.
- The `--config` and `--log-dir` options apply the same way as on Windows.
- Port values `4444` and `4445` are defaults and can be changed by configuration.
- XPPS uses TLS; a regular Stratum client does not connect directly to the XPPS port.
- On Unix systems, normal termination supports `SIGTERM`. The server does not wait for all active sessions to finish after a stop signal.