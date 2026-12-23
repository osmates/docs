---
title: "Security and limits of roaming"
description: "What your storage provider and anyone with an access key can see or change in a store, and what roaming doesn't do."
---

What your storage provider and anyone with an access key can see or change in a store, and what roaming doesn't do.

## What a store holds

A Mac encrypts everything before it puts it in the store: disks, files, the list of each checkpoint's parts, and the names of machines and Macs. Each machine has its own key, sealed to each Mac of the store and to the store's recovery key.

A Mac deletes a Windows machine's TPM from its copy when it parks the machine, so a parked copy holds none.

## What your provider sees

Your provider, and anyone with an access key, sees each object's name, size, and time. Names hold only random IDs. They also see each Mac's public key, and when a Mac asks to join. They can't read a machine, its name, or a Mac's name.

## What someone with an access key can do

They can delete objects, hold them back, or put older ones back. They can't read or forge one, since a Mac of the store signs what it writes.

A Mac refuses a checkpoint older than one it has seen. A Mac that hasn't seen the newer one can be led to move a machine that runs elsewhere. Both copies then run until the machine's Mac reads the store, and one becomes a fork. If a key leaks, [replace it](/docs/roaming-macs#replace-an-access-key) at once.

## What the recovery key opens

The store's recovery key opens every machine in it, older checkpoints too. It lets any Mac join without another Mac's approval.

A replaced recovery key still opens what was sealed with it, and so do a removed Mac's keys. Either one also needs an access key to read the objects.

## Limits

- One Mac runs a machine at a time. Two copies run only after a forced move or an older pointer put back, until the other Mac reads the store.
- Only Windows and Linux machines roam. macOS and FreeBSD machines, templates, and temporary machines don't.
- A suspended machine can't park. Shut it down first.
- Each Mac that had a machine keeps a copy as large as its disks.
- AI agents can't start roaming, move, park, or stop roaming a machine. Those are for you alone.
- A Mac has to join a store before it can move one of its machines here.
- What a store costs and how long a move takes on a real provider aren't measured yet.
