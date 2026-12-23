---
title: "Recover a Windows machine's TPM"
description: "Start a Windows machine on a Mac whose keys don't open its TPM, or give the machine a new TPM."
---

Start a Windows machine on a Mac whose keys don't open its TPM, or give the machine a new TPM.

Each Windows machine keeps its TPM state encrypted on disk, and so does each of its snapshots. Only this Mac's keys and your [recovery key](/docs/recovery-key) open it. A copy of the machine, in a backup or elsewhere, doesn't give away what Windows keeps in its TPM, such as BitLocker's key.

A machine from an earlier version is sealed at its first start in OSMates 0.9.0. Earlier versions no longer open it.

The machine needs its recovery key, or a new TPM, after:

- a restore from a backup, or Migration Assistant, on another Mac;
- a new or erased Mac;
- a switch between the official app and a [build from source](/docs/build-from-source), which has other keys;
- a reset of your login keychain, for a build from source.

## Start a machine that came from another Mac

The machine doesn't start, and says its TPM "keeps its state sealed with a key this Mac can't open". With the machine shut down, run this and type the recovery key that covered it on the other Mac:

```sh
osmates vm authorize win --recovery-key
osmates vm start win
```

OSMates checks that the key opens the machine's TPM, then seals it to this Mac and this Mac's recovery key. With no key of its own, this Mac keeps the one you typed. The other Mac no longer opens the TPM.

The command reads the key from the terminal without showing it, or from standard input, as with `pbpaste | osmates vm authorize win --recovery-key`.

## Give a machine a new TPM

Without the recovery key, or when the TPM state is gone:

```sh
osmates vm authorize win --new-tpm
```

The machine gets a new TPM at its next start, and Windows loses what it kept in the old one. BitLocker, where it's on, asks for its [recovery key](/docs/windows-use#if-windows-wont-start). Windows Hello, passkeys, and work or school keys are set up again.

The snapshots keep their TPM if this Mac opens the old key. Otherwise OSMates keeps the old key protector in the machine. A later `vm authorize win --recovery-key` with the key that covered it opens the snapshots' TPM again.

## Limits

- Backups and copies made before OSMates 0.9.0 hold the TPM state unencrypted. They open what that TPM protects until Windows clears its TPM or changes those keys.
- A suspended machine's saved memory isn't encrypted, and neither is a snapshot's. While BitLocker's drive is unlocked, that memory holds its key.
- A roaming machine opens with its store's keys, so `vm authorize` refuses a copy parked on another Mac. [Move the machine](/docs/roaming#move-a-machine-here) instead.

## If the TPM state is missing

The machine doesn't start, and says its TPM state is missing. OSMates never gives a sealed machine a new TPM unasked. Revert the machine to a [snapshot](/docs/snapshots#take-and-revert-snapshots), or give it a new TPM as above.

## If the recovery key is refused

`vm authorize` says the recovery key "doesn't open" the machine's key protector. Check the key you typed. Use the one that covered the machine on the Mac it came from: that Mac's own recovery key, or the store's key that Mac used instead.
