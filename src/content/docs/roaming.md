---
title: "Move a machine between your Macs"
description: "Keep a Windows or Linux machine in an S3 bucket of your own, and run it on whichever of your Macs you're at."
---

Keep a Windows or Linux machine in an S3 bucket of your own, and run it on whichever of your Macs you're at.

Requires [OSMates Pro](/docs/editions#what-pro-adds).

A machine that roams runs on one Mac at a time, its Mac. That Mac sends checkpoints of the machine to a store, a bucket you [set up first](/docs/roaming-store). Another Mac of the store moves the machine to it when you ask, downloading only what its copy lacks.

Roaming doesn't let two people use one machine at once, since only one Mac runs it. It isn't a backup either: stopping roaming deletes the machine's checkpoints from the store, and anyone with an access key can delete them too. For backups, use [Time Machine](/docs/volumes#back-up-machines-with-time-machine).

## Start roaming a machine

1. Select the machine. Choose **Machine > Machine Settings**, then click **General**.
2. Under **Roaming**, click **Roam Through**.
3. Choose the store, then click **Roam**.

OSMates sends the whole machine as its first checkpoint, and the machine stays on this Mac. In Terminal:

```sh
osmates roam enable dev home
```

## Send checkpoints

A checkpoint sends what changed since the last one. The machine's Mac sends one each time the guest shuts down. A forced turn-off, a crash, or a suspend sends none.

To send one now, also while the machine runs, choose **Machine > Checkpoint Now**, or run:

```sh
osmates roam checkpoint dev
```

To send none at shutdown, choose **OSMates > Settings**, then click **Roaming** in the sidebar. Turn off **Checkpoint when the machine shuts down**.

The store keeps the newest 7 checkpoints of each machine. Each one also stays on its Mac as a [snapshot](/docs/snapshots#schedule-automatic-snapshots).

## Park a machine

Park a machine before you leave its Mac, so another Mac moves it without force.

1. Shut down the machine.
2. Choose **Machine > Park**, then click **Park**.

OSMates sends a last checkpoint, and the machine shows as Parked. Its disks stay here for a later move back. In Terminal:

```sh
osmates roam park dev
```

## Move a machine here

1. Choose **File > Move Machine Here**.
2. Select the machine. If this Mac has no copy of it yet, enter a **Name** and choose a **Volume**.
3. Click **Move Here**.

For a copy already in the library, choose **Machine > Move Here** instead. A machine that another Mac still has shows **Take Here**: park it on that Mac first, or [take it](#take-a-machine-from-a-mac-thats-away). The move goes on if you close the sheet. In Terminal:

```sh
osmates roam move-here dev
```

To make a later move shorter while another Mac still has the machine, click **Download Ahead**, or run `osmates roam prefetch dev`.

## Take a machine from a Mac that's away

If the machine's Mac is off or lost, and the machine isn't parked:

1. Choose **File > Move Machine Here**, select the machine, then click **Take Here**.
2. Check the checkpoint and time that the alert names, then click **Take Machine**.

This Mac takes the machine as of its last checkpoint. What the other Mac did since is lost to this copy. In Terminal:

```sh
osmates roam move-here dev --force
```

A copy running on the other Mac goes on until that Mac reads the store: at a start online, before a checkpoint, or within 15 minutes while it runs. It then shows Moved to and doesn't start. Delete it, [clone it](/docs/clone) into a machine of its own, or take the machine back the same way.

## Stop roaming a machine

1. On the machine's Mac, choose **Machine > Machine Settings**, then click **General**.
2. Under **Roaming**, click **Stop Roaming**, then confirm.

The machine's checkpoints leave the store, and it stays on this Mac as a machine that doesn't roam. Copies on other Macs then show No Pointer in Its Store: delete them there. In Terminal:

```sh
osmates roam disable dev
```

If this Mac can't reach the store, click **Stop Roaming on This Mac Only**, or add `--local`. The store keeps the machine, and another Mac can still take it, so two copies would run.

Every command is in the [`roam` reference](/docs/cli/roam). To see where each machine is, see [Check where a roaming machine is](/docs/roaming-status).
