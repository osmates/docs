---
title: "Install and use macOS"
description: "macOS installs in a machine from Apple's newest restore image for your Mac, or from an IPSW file you already have."
---

macOS installs in a machine from Apple's newest restore image for your Mac, or from an IPSW file you already have.

## Install macOS

With macOS 27 or later on your Mac and in the machine, OSMates sets up the account and the guest agent for you.

1. Choose **File > New Machine**.
2. Select **macOS**. The form names the newest version for your Mac.
3. Enter a **Name**, then a **Password** and **Verify** for the account. The password follows your Mac's password rules, which your organization can make stricter. If it doesn't meet them, New Machine says what's missing before anything downloads.
4. Click **Customize** to check **Language & Region**, which starts with your Mac's settings, and **Resources**. Then click **Done**.
5. Click **Create**.

Creation starts the machine once to set up the account and the guest agent, then starts it again with its window open. The account signs in by itself. If the machine shows a locked screen, which macOS doesn't report, run `osmates vm sign-in mac --locked`.

To create a British English machine with a Dvorak keyboard in Terminal, with the password in `$PASSWORD`:

```sh
printf '%s\n' "$PASSWORD" | osmates vm create mac --image macos --password-stdin --start \
    --language en-US,en-GB --region GB --time-zone Europe/London --keyboard Dvorak
```

Add `--ipsw` with the path of a restore image you have, and `--remote-login` to turn on Remote Login. To bring a machine from another app, see [Move a machine from another app](/docs/import-machine#move-macos-from-another-app).

## Set up macOS yourself

When your Mac or the restore image is older than macOS 27, you finish Setup Assistant and install the guest agent yourself. New Machine then asks for no password.

1. Choose **File > New Machine**, then select **macOS**, or **IPSW File** for a restore image you have.
2. For an IPSW file, click **Choose** beside **Installation File** and select it. Then click **Create**.
3. Once the machine starts, finish Setup Assistant in its window.
4. In the guest, open `/Volumes/My Shared Files` and install `OSMates Agent.pkg`.

macOS 12 doesn't mount that folder. Copy `OSMates Agent.pkg` from `OSMates.app/Contents/Resources/MacGuestTools` into the guest instead, such as with AirDrop.

A macOS 27 machine needs macOS 26.6 or later on your Mac. On macOS 26.4 or 26.5, New Machine refuses a macOS 27 restore image. Update your Mac in **System Settings > General > Software Update**, or use an IPSW of macOS 26.

## Run two macOS machines at once

Apple allows two running macOS machines, counting every app on your Mac. A machine that's off with its window open doesn't count. A third start [waits or is refused](/docs/power#start-a-machine).

## Start in macOS Recovery

macOS Recovery has Disk Utility, Reinstall macOS, and Terminal. A shut-down machine starts there once, and its next start boots macOS.

1. Select the machine in the library.
2. Hold Option, then choose **Machine > Start in Recovery**.
3. In the machine's window, click **Options**, then click **Continue**.

```sh
osmates vm start dev --recovery
```

To leave, choose **Apple menu > Shut Down** in the machine. macOS Recovery ignores **Machine > Shut Down**, which turns the machine off after 30 seconds. A machine you suspend in macOS Recovery resumes there.

The guest agent doesn't run in macOS Recovery, so AI agents use only the screen and input. A suspended machine starts there only after `osmates vm stop dev --discard` discards its saved memory.

## Let agents read the controls

1. In the machine, choose **Apple menu > System Settings**, then click **Privacy & Security** in the sidebar.
2. Click **System & App Protection Override**. In macOS 27 to 27.2 it's **Device Control and Data Access**, and before macOS 27 it's **Accessibility**.
3. Turn on **OSMates Agent**. If it isn't listed, click **+** and choose it in `/Library/Application Support/OSMates`.

Clones keep this permission, and AI agents can't turn it on for you.

## Use iCloud

Sign in to your Apple Account yourself, in the machine. iCloud works in machines installed from macOS 15 or later.

You sign in again when the machine gets a new identity:

- You clone it, or copy it to another Mac.
- You start it on another Mac from a [drive you can unplug](/docs/volumes#move-a-machine).
- A second copy starts while one runs.

A machine starts only on a Mac that supports its hardware model.

A clone that [keeps the machine identifier](/docs/macos-xcode#keep-the-machine-identifier) is a copy, so only one of them runs at a time. Apple explains its [iCloud rules for macOS machines](https://developer.apple.com/documentation/virtualization/using-icloud-with-macos-virtual-machines).

## Update macOS inside a machine

1. Start the machine.
2. Select it in the library, then choose **Machine > Update macOS**.
3. Check the update, then click **Update**. If you see a password field, enter the account's password.

OSMates first saves a `Before macOS <version>` snapshot, and installs nothing without it. The install takes 30 minutes or more. In Terminal, save the password with `osmates vm password mac`, then run `osmates vm update-macos mac`.

To undo the update, revert to that snapshot. To stay there, turn off automatic updates in the machine. If the screen stays black, see [macOS machine breaks after an update](/docs/known-issues#macos-machine-breaks-after-an-update).

While Software Update offers an update, OSMates also saves the machine every 6 hours on the first day, then daily. A new major version installs only from System Settings in the machine.

## Limits

- A macOS machine has one display, the most Apple Virtualization gives it. **Displays** in Machine Settings shows 1 and says so, and **View > Enter Full Screen on All Displays** stays dimmed. The window goes full screen on any of your Mac's screens.
