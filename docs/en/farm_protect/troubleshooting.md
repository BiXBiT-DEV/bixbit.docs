---
title: Diagnostics and typical scenarios
seoTitle: Farm protect | Diagnostics and typical scenarios Farm protect | BiXBiT Docs
description: Diagnostics and typical scenarios Farm protect
order: 0
---
# Diagnostics and Typical Scenarios

## Farm Protect does not start

1. Run the EXE from PowerShell to see messages before log files are opened.
2. Check that the keys you entered are correct, if you specified any.
3. Make sure the Windows account has write permissions to the configuration file and the logs directory.
4. If the message contains `API error`, check whether `api_port` is occupied by another process.

## Miner does not connect

1. Make sure Farm Protect is running and the required algorithm is present in the build.
2. Verify the IP of the Farm Protect computer and the local port from the configuration.
3. Check the inbound connection rule in Windows Defender Firewall.
4. Make sure the port is not occupied by another application.
5. Find client connection events and errors of the corresponding pool in `proxy.log`.

If the miner runs on the same computer, you can use `127.0.0.1`. For another device on the LAN, you need the Farm Protect computer's local network address.

## Miner connected but there is no work

1. Check the availability of the external pool.
2. Verify the pool URL and protocol.
3. Check the worker name and password.
4. If XPPS is used, check the availability of the XPPS server and its authorization.
5. Check codes `3101`–`3104`, `5102`, `5104`, `5112`, `5113`.
6. If the pool connects but shares are rejected, check the device algorithm and difficulty.

## No connection to XPPS

- Make sure the address is written as `host:port` without a scheme.
- Check DNS and TCP port availability.
- Check TLS and XPPS version compatibility.
- Check the credentials if authorization is enabled on the server.
- If there are multiple addresses, check all addresses in the list.

Important: when `user_pools` is non-empty, the proxy routes user pools through XPPS. If XPPS is unavailable, it does not switch to a direct route.

## Local API is unavailable

- Check `api_port` (default 8082).
- Make sure the application has successfully started the API.
- Check Windows Firewall and network availability.
- Send a single JSON line ending with `\n`.
- Do not keep a connection open without sending a complete line for more than 10 seconds.
- Use the correct uppercase `coin` name: `BTC`, `LTC`.

Do not expose the local API to an untrusted network: it has no TLS and no authentication.

## Logs are not being created

1. Check the `logs` directory in the data directory or the `--log-dir` path.
2. Check permissions to create the directory and files.
3. Make sure the disk is not full and the file is not locked.
4. Run the application from PowerShell and save the `No log files: ...` message.

## Update is not installed

- Make sure there is network access and access to the update server.
- Check whether the update link has expired.
- Make sure there is enough disk space.
- If UAC appears, confirm the request only if you expect the update and trust the source.
- If UAC is declined or the download fails, the current version remains unchanged; look for `Update failed` in `proxy.log`.

## What to attach to a support request

Provide:

- the Farm Protect version/revision and build type, if known;
- the Windows version;
- the exact launch command (hide secrets and passwords);
- the `proxy.conf` configuration with masked addresses/credentials, if they are confidential;
- the relevant fragment of `proxy.log` and `api.log`;
- the time the error occurred and the steps after which it appeared;
- the algorithm, device type, pool address/type, and whether XPPS is used.

Do not send `sv2_authority_secret`, passwords, JWT tokens, or other secret values.