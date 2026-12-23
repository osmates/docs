---
title: "Roam Windows and Linux machines"
description: "What a roaming machine takes from Mac to Mac, what each Mac keeps for itself, and what Windows and Linux see after a move."
---

What a roaming machine takes from Mac to Mac, what each Mac keeps for itself, and what Windows and Linux see after a move.

## What moves with a machine

A checkpoint holds the machine's disks, firmware variables, clock, TPM, and hardware and display settings. It also keeps the machine's identifier and MAC address.

Each Mac keeps its own:

- Name and host name.
- Network, shared folders, forwarded ports, USB devices, camera, and security key. A passkey made on one Mac works when the machine runs there again.
- Credentials, Start at Login, Keep This Mac Awake While It Runs, Restart When Not Responding, recording, and inserted disc.
- Snapshots and a suspended state.
- The guest account's saved password.

A machine that's new to a Mac starts there on NAT.

## Sign in after a move

A Mac that the machine moved to has no saved password for its account. To sign in to a Windows machine from Terminal there, save the password first. `vm password` reads it from standard input:

```sh
osmates vm password win
osmates vm sign-in win
```

## Windows

The TPM moves with the machine, [sealed](/docs/windows-tpm) with a key each Mac of the store opens, so Windows sees the same TPM on each Mac. A forced move or a revert brings back the TPM as it was with those disks.

These aren't measured yet, so OSMates doesn't promise them:

- Whether Windows stays [activated](/docs/windows#activate-windows) after a move to a Mac with another chip generation.
- Whether BitLocker, where you turned it on, asks for its [recovery key](/docs/windows-use#if-windows-wont-start) after a move.
- Whether the Windows Hello PIN and sign-in work after a move, a forced move, or a revert.
- Whether a machine joined or registered with Microsoft Entra ID keeps its sign-in and device management.

Before you roam a Windows machine, keep its BitLocker recovery key and its account's password where you can reach them.

## Linux

On both engines, the instance ID stays, so cloud-init doesn't treat the first start on another Mac as a first boot. The SSH host keys, `/etc/machine-id`, and the DHCP DUID are on the disk, so they move with it.

| Engine | Also moves |
|---|---|
| Apple Virtualization | The machine identifier, so the guest sees the same machine |
| The OSMates engine | The firmware and its variables. Each move gives the machine a new VM Generation ID. |
