---
title: "Rename a machine"
description: "Each machine has a name you choose and a host name for ssh and its guest, and you change each on its own."
---

Each machine has a name you choose and a host name for ssh and its guest, and you change each on its own.

## Names and host names

The name is what the library, window titles, and menus show, such as Build Server or Máy ảo của tôi. It has up to 64 characters in any script, without a slash or a colon.

The host name is the machine's name in ssh and, in Linux, the guest's own, such as `build-server`. It has lowercase letters, digits, and hyphens. New Machine makes it from the name. To give another, click **Customize** and type it in **Host Name** before you click **Create**.

No two machines share a name or a host name, whatever the case.

## Rename a machine in the library

1. Control-click the machine in the sidebar, then choose **Rename**.
2. Type the new name, then press Return.

Press Escape to keep the old name. A running machine's window shows the new name at once. **Machine > Rename** and **Name** in Machine Settings under **General** rename it too.

## Change the host name

1. Shut the machine down.
2. Select it, choose **Machine > Machine Settings**, then click **General**.
3. Click **Edit** beside **Host Name**, type the new host name, then click **Change**.

`ssh <host name>` reaches the machine at once, and the old host name doesn't. The guest takes the new one as this table says:

| System | The guest's own name |
|---|---|
| Linux | Takes the new host name at its next start |
| Windows | Keeps its computer name: change it in **Settings > System > About** in Windows |
| macOS | Keeps its computer name: change it in **System Settings > General > Sharing** in macOS |
| FreeBSD | Keeps its host name |

## In Terminal

Commands take a machine's name, host name, or identifier. Quote a name with spaces. To rename `dev`, then change its host name:

```sh
osmates vm rename dev "Build Server"
osmates vm rename "Build Server" --host-name build
```

`osmates vm list` shows each name, with the host name after it when the two differ. An AI agent renames a machine with [`vm_rename`](/docs/mcp/vm_rename), and only you change a host name.
