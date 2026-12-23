---
title: "Add and remove a store's Macs"
description: "Join another Mac to a store, take out one you no longer use, and replace a store's keys."
---

Join another Mac to a store, take out one you no longer use, and replace a store's keys.

## Add another Mac to a store

Requires [OSMates Pro](/docs/editions#what-pro-adds).

Give the new Mac an [access key of its own](/docs/roaming-store#give-each-mac-an-access-key) first. Then, on the new Mac:

1. Choose **OSMates > Settings**, then click **Roaming** in the sidebar.
2. Click **Add Store**. Enter a name, the store's endpoint, region, bucket, and prefix, and this Mac's access key. Click **Add Store**.
3. Click **Ask to Join**. Waiting for Approval shows this Mac's key and the store's key.
4. On a Mac of the store, open **Roaming** settings. Next to Asks to Join, click **Approve**.
5. Check that both keys match the new Mac's, then click **Approve**.
6. On the new Mac, click **Check Again**.

To join without an approval, click **Join with Recovery Key** in step 3 instead, and type the store's recovery key.

In Terminal, add the store with `osmates roam store add` as on your first Mac. Then ask to join, approve the Mac on a Mac of the store, and run `roam join` again on the new Mac:

```sh
osmates roam join home
osmates roam devices
osmates roam devices approve <device>
```

Replace `<device>` with the device ID that `roam devices` lists under Asking to join. To join with the recovery key, add `--recovery-key` to `roam join`.

## Remove a Mac from a store

1. At your provider, delete that Mac's access key. With it, a removed Mac can still read and delete the store's objects.
2. On another Mac of the store, choose **OSMates > Settings**, then click **Roaming** in the sidebar.
3. Under the store's Macs, click **Remove** next to the Mac, then click **Remove**.

```sh
osmates roam devices remove <device>
```

Each machine's next checkpoint then sends its disks whole, under new keys. A machine that was on the removed Mac stays there until you [take it](/docs/roaming#take-a-machine-from-a-mac-thats-away). To remove the Mac you're on, park its machines, then run the command with its own device ID.

## Replace an access key

If a Mac's access key stopped working or leaked, make a new key for that Mac at your provider. Then, on that Mac:

1. Choose **OSMates > Settings**, then click **Roaming** in the sidebar.
2. Click **Replace Access Key**, enter the new key, then click **Replace**.
3. Once the store works, delete the old key at your provider.

OSMates keeps the new key only once it passes the test and opens the same store. In Terminal:

```sh
osmates roam store credential home --access-key-id <id>
```

## Replace the store's recovery key

Replace the key if it leaked or you lost it.

1. Choose **OSMates > Settings**, then click **Roaming** in the sidebar.
2. Click **Replace Recovery Key**, then click **Replace Recovery Key** in the sheet.
3. Save the new key in your password manager, then click **Done**.

```sh
osmates recovery-key create --replace --store home
```

Checkpoints from then on open with the new key alone. The old one still opens older checkpoints until the store deletes them. Each machine's next checkpoint sends its disks whole.

## Use the store's recovery key on this Mac

A [recovery key](/docs/recovery-key) lets another Mac start this Mac's Windows machines, as after a restore from a backup. If this Mac has no key of its own, its Windows machines that don't roam can use the store's.

A key you typed to make or join the store is used at once. One that another Mac of the store chose is offered: click **Use Store’s Key**, or **Create My Own** to make one for this Mac alone. In Terminal:

```sh
osmates recovery-key use --store home
```

## Remove a store from this Mac

1. Park or stop roaming each machine of the store that's on this Mac.
2. Choose **OSMates > Settings**, then click **Roaming** in the sidebar.
3. Click **Remove Store**, then click **Remove**.

```sh
osmates roam store remove home
```

The store's objects stay at the provider, and its other Macs keep using it. Parked copies on this Mac stay parked.
