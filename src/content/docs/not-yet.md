---
title: "What isn't supported yet"
description: "Some things don't work in OSMates yet, and they can change what you plan to run."
---

Some things don't work in OSMates yet, and they can change what you plan to run.

A problem with a workaround is in [Fix a known problem](/docs/known-issues). What depends on the engine, such as sound, cameras, and the battery, is in [What each system supports](/docs/engines).

## Graphics and displays

- A Windows machine has one display, with 3D acceleration on or off. Neither of its display drivers draws more.
- A macOS machine has one display, and so does Linux on Apple Virtualization without 3D acceleration. Apple Virtualization gives them no more.
- Remote views and recordings show only Display 1 of a machine with [several displays](/docs/displays), and one display can't show on two screens at once.
- Windows and Linux show no HDR. None of their display drivers draws it.
- Linux with [3D acceleration](/docs/linux-graphics#limits) on can't suspend or keep memory in a snapshot.
- Xfce, and GNOME on Apple Virtualization without 3D acceleration, don't follow [Retina](/docs/linux-graphics#draw-sharp-on-a-retina-screen).

## Windows

- Windows logs TPM-WMI events 1040 and 1041 at every start. Its virtual TPM has no endorsement key certificate Microsoft trusts, so features that need TPM attestation don't work.
- Games whose anti-cheat refuses a machine or an Arm processor don't start. Ragnarok Online's international version is one: its Easy Anti-Cheat says it doesn't support an ARM64 processor.

## Linux

- Linux shares only plain text with your Mac's clipboard. See [Share the clipboard](/docs/files#share-the-clipboard).
- You can't drag files onto or out of a Linux machine's window. Use a [shared folder](/docs/files#share-a-folder-of-your-mac) instead.
- The ready-made desktops are Ubuntu 26.04 LTS with GNOME, Debian 13 with Xfce, Omarchy with Hyprland, and Fedora Workstation with GNOME from its ISO. Another desktop needs [your own user-data](/docs/linux#add-your-own-user-data).
- Omarchy, and Ubuntu Server and Fedora Server from their ISOs, take no user-data.

## Network

- Bridged networks aren't available. Machines use NAT or a shared network.

## Apple's limits

- iCloud depends on the original macOS installation and the Mac it runs on. See [Use iCloud](/docs/macos#use-icloud).
- You can't choose a macOS machine's serial number.
- Only two macOS machines run at once. A third [waits for one to stop](/docs/macos#run-two-macos-machines-at-once).
- A Linux disk image must start from `\EFI\BOOT\BOOTAA64.EFI`. OSMates refuses an image without it.
- Linux kernels built for 64 KiB pages don't run on Apple silicon.
