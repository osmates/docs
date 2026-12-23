---
title: "Check where a roaming machine is"
description: "See which Mac has each roaming machine, and get a machine going again when it doesn't start or move."
---

See which Mac has each roaming machine, and get a machine going again when it doesn't start or move.

## See where machines are

The library shows where each roaming machine is in its status. Machine Settings shows it in **General**, under **Roaming**. In Terminal, this lists this Mac's roaming machines and every other machine in its stores:

```sh
osmates roam status
```

| Where | What it means | What to do |
|---|---|---|
| On This Mac | This Mac runs the machine and sends its checkpoints. | Use it as usual. |
| First Checkpoint Not Done | Its first checkpoint stopped, and it doesn't start. | Click **Roam Again**, or stop roaming. |
| Parked | It waits in the store, and its disks wait here too. | [Move it here](/docs/roaming#move-a-machine-here). |
| On "Studio" since a time | Another Mac has it, and this copy doesn't start. | Park it there and move it here, or [take it](/docs/roaming#take-a-machine-from-a-mac-thats-away). |
| Moving Here | A move to this Mac stopped partway. | Choose **Machine > Move Here** to finish it. |
| Moved to "Studio" | A forced move took it, and this copy is a fork. | Delete or clone this copy, or take the machine back. |
| No Pointer in Its Store | The store has no pointer for it. | See [If a machine's pointer is gone](#if-a-machines-pointer-is-gone-or-doesnt-verify). |
| Unknown | The background service couldn't read this Mac's record of the store. | [Report a problem](/docs/report-a-problem) if it stays. |

An AI agent reads the same in [`vm_info`](/docs/mcp/vm_info), as `roaming` and `roamingStatus`, and in [`vm_snapshots`](/docs/mcp/vm_snapshots).

## If a checkpoint or move stops

A network drop, a sleeping Mac, or a click on **Stop** can end a roaming job partway. The machine is then in one place:

- A checkpoint that stopped deletes its unsent snapshot, and the next checkpoint sends what's left.
- A move that stopped before the store named this Mac leaves the machine where it was. Move it again.
- A move that stopped after shows Moving Here. Choose **Machine > Move Here** to finish it.
- A park whose last write got no answer keeps the machine from starting: "A write of dev's pointer to home has no answer yet". Connect, then try again, and OSMates sends the write first.

Otherwise the machine's Mac starts it without a network. Another Mac never starts it.

## If a machine's pointer is gone or doesn't verify

The pointer is the object in the store that says which Mac has the machine. Stopping roaming deletes it. Otherwise, only someone with an access key can delete or change it.

On the machine's Mac, the Overview says its pointer "is gone" or "doesn't verify". Click **Roam Again**, which writes it again.

On another Mac, a copy then shows No Pointer in Its Store. Click **Roam Again** on the Mac that has the machine, then move it here. If no Mac of the store has it, delete this copy.

If a pointer doesn't verify and no Mac has the machine, [take it](/docs/roaming#take-a-machine-from-a-mac-thats-away). This Mac takes the newest checkpoint it trusts.

## If the store went back to an older checkpoint

A notification says the machine's store went back to an older checkpoint. Someone with an access key put back an older pointer.

The machine's Mac writes its own pointer again, so the machine stays there. Other Macs refuse the older checkpoint. Then [replace the access key](/docs/roaming-macs#replace-an-access-key) that may have leaked.

## If a store's Macs changed without you

OSMates says that a roster of the store "isn't the one this Mac verified", or "names a Mac that this Mac removed". A roster is the store's list of Macs, and someone with an access key replaced it.

1. On each Mac of the store, open **Roaming** settings and compare the store's Macs.
2. [Remove](/docs/roaming-macs#remove-a-mac-from-a-store) any Mac you don't know, and replace any access key that may have leaked.
3. On this Mac, join the store again with its recovery key: click **Join with Recovery Key**, or run `osmates roam join home --recovery-key`.

## If the store can't be reached or is damaged

| The message says | What to do |
|---|---|
| The store can't be reached | Check the Mac's connection, then try again. |
| The store is damaged | Someone with an access key deleted or changed its objects. A machine on a Mac goes on there, and stopping roaming and roaming it again sends it whole. A parked machine is lost, but for what a Mac's copy still holds. |
| The checkpoint needs a later OSMates | Click **Check for Updates**, and update OSMates on this Mac. |
| This Mac isn't one of the store's Macs yet | [Join the store](/docs/roaming-macs#add-another-mac-to-a-store) first. |
