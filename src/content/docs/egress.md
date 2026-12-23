---
title: "Limit what a machine reaches"
description: "Choose the destinations a machine can connect to, and see what it tried to reach."
---

Choose the destinations a machine can connect to, and see what it tried to reach.

## Limit what a machine reaches

New machines are **Open**. Agents can narrow a machine's access, and only you can widen it. An agent that needs a refused destination asks you, and **Allow** adds that one destination: see [Allow an agent](/docs/agent-access#allow-an-agent).

1. Choose **Machine > Machine Settings**, then click **Network**. In a machine window, choose **I/O > Network Access** instead.
2. Under **Network Access**, choose **Open**, **Allowed Destinations Only**, or **Blocked**.
3. For **Allowed Destinations Only**, click **+** to add destinations, or turn on **Package Registries**, **GitHub**, or **Model APIs**.

To set the mode in Terminal:

```sh
osmates vm egress dev --mode allowlist --allow example.com --allow preset:github
osmates vm egress dev --mode blocked
```

A clone keeps its source's access. A clone with the `agent-sandbox` preset is never open: see [Give an agent a sandbox](/docs/agent-sandbox).

## Add destination rules

A rule is `[tcp |udp ]destination[:ports]`. Without ports, a name allows TCP 80 and 443, and a range allows every port.

| Rule | Allows |
|---|---|
| `example.com` | That name |
| `*.example.com` | Names below that domain |
| `udp example.com:53` | That name on UDP 53. UDP rules need ports |
| `10.0.0.0/8` | That range, except your Mac's addresses |
| `[2001:db8::/32]:443` | That IPv6 range on port 443 |
| `tcp host:8080` | Port 8080 on your Mac, except loopback |
| `preset:github` | GitHub. Also `preset:packages` and `preset:models` |

An unlisted name looks as if it doesn't exist. An allowed name that resolves to a private address is dropped and logged as `rebinding`. Add that address range too.

## Apply a network change

A machine that's off uses the new mode at its next start. A machine on the OSMates engine, or one that started with limited access, changes at once.

A machine on Apple Virtualization that started **Open** works differently:

- **Blocked** cuts its network at once. SSH and forwarded ports keep working.
- **Allowed Destinations Only** needs a restart. Click **Restart**, or click **Restart Later** and choose **Machine > Restart** when you're ready. Until then, the machine shows **Network Off Until Restart**.

A restart from inside the guest doesn't apply the change.

## Review network activity

1. In the machine window, choose **I/O > Network Access > Show Network Activity**. Each row is a destination the machine tried to reach, newest first, with the result and the reason.
2. Set **Show** to **Refused**.
3. Click **Allow** beside a refused destination.
4. Check the rule the sheet names, then click **Allow**. Return doesn't add it.

![Network activity showing refused connections with their time, destination, port, and reason](../../assets/egress-network-activity.png)

A machine on Apple Virtualization that started **Open** shows **Traffic Not Shown**. To follow the log in Terminal:

```sh
osmates vm logs dev --source egress --follow
```

Logs are in `~/Library/Application Support/OSMates/Egress`, and are deleted after 14 days. An agent session's [recording](/docs/agent-history#record-what-agents-do) keeps the lines written during it.

## Limits

- A machine can't reach services that listen only on your Mac's loopback, in any mode. It can't send to IPv6 multicast groups either, though IPv4 discovery works.
- A machine on Apple Virtualization that started **Open** is the exception. Its packets to `127.0.0.0/8` are dropped, but services on `::1` can get its datagrams.
- On Apple Virtualization, limited access slows transfers to about a sixth of normal speed.

To see everything a machine reaches, or turn it off at once, see [Isolate a machine](/docs/isolate). [What each system supports](/docs/engines) compares the engines.
