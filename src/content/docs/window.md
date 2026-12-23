---
title: "Use a machine's window"
description: "A running machine with a display opens in its own window, with a toolbar, full screen, and a DVD drive."
---

A running machine with a display opens in its own window, with a toolbar, full screen, and a DVD drive.

## Open a machine's window

Select the running machine in the library, then click **Open** on its Overview, or choose **Machine > Open**. Starting a machine opens it too.

Click inside the display to type in the guest, as [Use the keyboard and shortcuts](/docs/keyboard) explains.

The window of a machine that's off, suspended, or paused shows its last screen, blurred, behind its name and state. Click **Start** or **Resume**, or press Return. A failed machine's window says what went wrong. Click **Show in Library** for the ways to fix it. When your Mac pauses the machine, the window says what it waits for, with **Open Storage Settings** when the disk is full.

## Use the toolbar

To add **Force Stop**, **Restart**, **Capture Keyboard**, a Linux machine's **All Displays**, or a Windows machine's **Apps Only**, choose **View > Customize Toolbar**.

Actions not in the toolbar are in the Machine and I/O menus. To change the hardware, see [Change a machine's settings](/docs/settings).

## Resize the window

Drag the window's edge to change the guest's resolution, if the guest supports it. For a fixed size, see [Change the display](/docs/settings#change-the-display).

When you unplug a screen, the window moves to another one and shrinks to fit. The machine keeps its resolution until you resize the window.

Each of a Linux machine's displays has a window of its own, which sets that display's resolution the same way, as [Use several displays](/docs/displays#size-each-display) explains. Each of these windows opens on the screen it was last on. When you plug that screen in again, the window goes back to it, unless you moved the window meanwhile.

## Use full screen

To fill a screen with the window, choose **View > Enter Full Screen**. The machine takes the screen's size, and the new screen's size if you unplug that screen.

The toolbar stays unless you turn off **View > Always Show Toolbar in Full Screen**. While the keyboard is captured, the menu bar and Dock hide, so release the keyboard to reach them.

To fill every screen with a Linux machine, one display per screen, choose **View > Enter Full Screen on All Displays**, as [Use several displays](/docs/displays#fill-every-screen-of-your-mac) explains. There, unplugging a screen takes its display away instead.

## Use the pointer

Over a Linux machine's display, your Mac's pointer takes the shape of the guest's pointer, such as an arrow or a text cursor. It moves with your hand at once. On Apple Virtualization, this needs 3D acceleration, and your Mac's arrow shows until the guest agent runs.

While an agent drives the machine, your Mac's arrow shows and the guest draws its own pointer. Omarchy draws its own pointer too, and your Mac's pointer hides over its display.

## Capture the pointer for games

Windows and Linux machines can take the pointer, so a game gets relative motion.

1. Choose **I/O > Capture Pointer**. Your Mac's pointer disappears.
2. To release the pointer and the keyboard, keep the mouse still and press Control-Option.

Control-Command-P releases only the pointer. Switching to another app releases it too.

## Insert a disc

Every machine has a DVD drive. A running machine gets the disc at once, and one that's off at its next start.

1. In the machine window, choose **I/O > Disc > Insert Disc**.
2. Select an ISO or CDR file, not a symbolic link or Finder alias.

To swap or remove the disc, choose **Change Disc** or **Eject** in the same menu. In the library, use the **Machine** menu or the **Disc** section of the inspector. Dragging an ISO file to that section inserts it.

| System | The disc appears | Before you click Eject |
|---|---|---|
| Windows | In Explorer's empty DVD drive, within a second | Nothing, but eject in OSMates: Explorer's Eject does nothing while a program locks the drive |
| Linux | As a read-only USB disk you mount | Unmount it in Linux |
| macOS | Under `/Volumes` | Eject it in the guest's Finder, or macOS reports an improperly ejected disk |

If the guest still holds the disc, Eject waits 10 seconds, then offers **Eject Anyway**. A disc on an external volume keeps that volume busy until you eject it.

In Terminal, insert a disc, then eject it. `--force` ejects a disc the guest still holds.

```sh
osmates vm disc insert win ~/Downloads/tools.iso
osmates vm disc eject win
```

In Linux, find the disc's device, then mount it. Mount it again after a resume or a revert.

```sh
osmates vm exec dev -- lsblk -f
osmates vm exec dev -- mount -o ro /dev/sda /mnt
```

On Apple Virtualization, a disc must be on the same drive as the machine, and a Linux machine without a display that started without a disc must shut down before you insert one. On the OSMates engine, a disc can be on any drive.
