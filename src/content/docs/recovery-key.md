---
title: "Make a recovery key"
description: "Make the key that lets another Mac start this Mac's Windows machines, as after a restore from a backup."
---

Make the key that lets another Mac start this Mac's Windows machines, as after a restore from a backup.

Each Windows machine keeps its [TPM sealed](/docs/windows-tpm) with keys that only this Mac opens. Without a recovery key, the TPM is lost with this Mac. So is what Windows keeps in it, such as BitLocker's key and Windows Hello's.

## Make the key

1. Choose **OSMates > Settings**, then click **General** in the sidebar.
2. Under **Recovery Key**, click **Create Recovery Key**, then click **Create Recovery Key** in the sheet.
3. Click **Copy Recovery Key**, and save the key in your password manager.
4. Click **Done**.

OSMates also offers the key with your first Windows machine, and when it first seals the machines you have. Click **Not Now** to skip. In Terminal:

```sh
osmates recovery-key create
```

The key is 56 letters and digits, shown once. OSMates keeps no copy, so keep it off this Mac. The Windows machines you have are sealed to it at once, and new ones as you make them. If OSMates names a machine it couldn't open or write, that machine keeps the key it had.

## Replace the key

Make a new key if the one you have leaked or is lost. The machines sealed again here then no longer open with the old one.

1. Choose **OSMates > Settings**, then click **General** in the sidebar.
2. Under **Recovery Key**, click **Replace Recovery Key**, then click **Replace Recovery Key** in the sheet.
3. Save the new key in your password manager, then click **Done**.

```sh
osmates recovery-key create --replace
```

If OSMates shows the key but the change then fails, keep that key and click **Try Again**. Some machines can be sealed to it already.

## Use a store's key instead

A Mac that roams machines through a store can use the store's recovery key for its other Windows machines too. See [Use the store's recovery key on this Mac](/docs/roaming-macs#use-the-stores-recovery-key-on-this-mac). A key of this Mac's own replaces the store's.

## Limits

- The key covers the machines that don't roam. A roaming machine opens with its [store's recovery key](/docs/roaming-store#add-the-store-on-your-first-mac).
- While OSMates can't read this Mac's keychain, as while it's locked, Settings says it can't tell whether this Mac has a key. A new key then replaces any it has.
