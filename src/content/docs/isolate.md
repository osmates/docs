---
title: "Isolate a machine"
description: "See everything a machine reaches outside its disks, and turn it all off at once."
---

See everything a machine reaches outside its disks, and turn it all off at once.

## See what a machine reaches

1. Choose **Machine > Machine Settings**, then click **General**.
2. Read **What It Reaches**.

The section lists shared folders, the clipboard, drag and drop, network access, credentials, USB devices, port forwards, and the AI agents allowed to use the machine.

To see the same in Terminal:

```sh
osmates vm info dev
```

An agent sees the same list in `vm_info`, without the access you gave other agents. Its own access shows there as what it may do.

## Isolate a machine

Isolating turns off shared folders, the clipboard, drag and drop, USB devices, and port forwards, and blocks the network. It works on a running machine too.

1. Select the machine in the library, or click its window.
2. Choose **Machine > Isolate**, in the library or in the machine window.
3. Click **Isolate**. For a machine with allowed destinations, click **Keep Allowed Destinations** to leave its network as it is.

Machine Settings also has **Isolate** under **What It Reaches**.

To isolate in Terminal:

```sh
osmates vm isolate dev
osmates vm isolate dev --keep-allowlist
```

Programs in the guest lose their shared folders and forwarded ports at once. Credentials stay granted, and agents keep their access. Only you can isolate a machine.

## Turn a part back on

Each part comes back on its own, from its settings pane or command:

| Part | App | Terminal |
|---|---|---|
| Shared folders, clipboard, drag and drop | **Sharing** | `osmates vm set dev --share`, `--clipboard`, `--drag-and-drop` |
| Network access | **Network** | `osmates vm egress dev --mode open` |
| Port forwards | **Network** | `osmates vm set dev --forward 8080:80` |
| USB devices | **USB** | `osmates vm usb attach dev 0781:5581` |

USB devices are forgotten, so attach each one again, as [Use USB devices](/docs/usb) shows.

## If a part stays on

The result names each part that couldn't be turned off, with the reason. Fix what it says, then isolate the machine again. It only turns off what's still on.
