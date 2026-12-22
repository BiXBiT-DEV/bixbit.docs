---
title: Farm protect
seoTitle: Farm protect | BiXBiT Docs
description: >-
  BiXBiT Farm Protect is a traffic proxying service between mining devices and a
  pool. It provides a secure connection to the pool via TLS, reduces traffic
  consumption, improves connection stability, and simplifies equipment
  monitoring.
order: 0
---
# Farm Protect

BiXBiT Farm Protect is a traffic proxying service between mining devices and a pool. It provides a secure connection to the pool via TLS, reduces traffic consumption, improves connection stability, and simplifies equipment monitoring.

## **Features**

- Proxying traffic from any pool for SHA256d (BTC) and Scrypt (LTC). This helps maintain a stable connection between the device and the pool.
- Traffic compression. When one or more devices are connected, traffic consumption is noticeably reduced. If the client is connected to an XPPS server, traffic usage will be even lower.
- Full traffic encryption along the path from the device to the pool. The proxy supports TCP and TLS connections, and the server side supports the same connection types, so traffic is protected along the entire path.
- Convenient farm monitoring via GUI. The interface immediately shows how many devices are connected to the proxy, which devices they are, and how they are operating.

## **Two main usage scenarios**

1. **Local proxy on the farm.** Devices are pointed to the local proxy address on the local network, and pool addresses are configured in the proxy itself. This saves traffic but does not provide encryption.
2. **Proxy via an XPPS server.** The server side is installed on a server, and the client side points to its address. Traffic between the client and server sides is additionally compressed and encrypted. This option enables encryption and improves connection stability.

## **Supported devices for Farm Protect**

The program supports any devices that work with SHA256d (BTC) and Scrypt (LTC) algorithms.

Important to note that TLS connection to the pool is not supported by all firmware. Guaranteed TLS support is provided only on devices with BiXBiT firmware. TLS support is not guaranteed on factory or other firmware. You can only verify it empirically: connect the device directly to a TLS pool. If the connection is successful, TLS connection through the proxy will work. If not, TLS connection through the proxy is impossible.