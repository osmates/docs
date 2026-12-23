---
title: "Requirements"
description: "You need macOS 26.4 or later on a Mac with Apple silicon, plus memory and disk space for each machine."
---

You need macOS 26.4 or later on a Mac with Apple silicon, plus memory and disk space for each machine.

## Check your Mac

1. Choose **Apple menu > About This Mac** and check that it shows macOS 26.4 or later.
2. Check the free space on the volume that holds your home folder.

New Machine says before you create a machine if there isn't room for it, and its Customize sheet shows the space it needs. The free-space limits are in [Manage disk space](/docs/storage#keep-room-on-your-mac).

## What needs macOS 27

On macOS 26, OSMates runs Windows, Linux, and macOS machines with networks, snapshots, and agents. These need macOS 27 or later on your Mac:

- [USB devices](/docs/usb) in any machine.
- [3D acceleration](/docs/linux-graphics#use-3d-acceleration) and [Secure Boot](/docs/linux-use#use-secure-boot) for Linux on Apple Virtualization. Linux desktops run on the OSMates engine, which has 3D on macOS 26 too, as does a server you create there.
- Unattended setup of a [macOS machine](/docs/macos), and [macOS for Xcode](/docs/macos-xcode).
- The guest's own CPU time in a machine's **Usage** on the OSMates engine.

A macOS 27 machine needs macOS 26.6 or later on your Mac. The fix for macOS machines that break after an update needs macOS 27.2, as [Known issues](/docs/known-issues#macos-machine-breaks-after-an-update) says.

## What each machine gets

Every machine runs an Arm64 system. New Machine starts at these defaults, and you can lower them to the minimums.

| System | New machine gets | At least |
|---|---|---|
| Debian 13 (trixie) | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| Ubuntu 26.04 LTS | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| Fedora 44 Cloud | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 5 GiB disk |
| Ubuntu 26.04 LTS Desktop | 4 CPUs, 8 GiB memory, 64 GiB disk | 1 CPU, 4 GiB memory, 25 GiB disk |
| Debian 13 Desktop | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 2 GiB memory, 16 GiB disk |
| Debian 13 for Agents | 2 CPUs, 1 GiB memory, 8 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| Omarchy | 4 CPUs, 8 GiB memory, 64 GiB disk | 1 CPU, 4 GiB memory, 32 GiB disk |
| Ubuntu Server 26.04 LTS (ISO) | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 2 GiB memory, 8 GiB disk |
| Fedora Server 44 (ISO) | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 2 GiB memory, 8 GiB disk |
| Fedora Workstation 44 (ISO) | 4 CPUs, 8 GiB memory, 64 GiB disk | 1 CPU, 4 GiB memory, 20 GiB disk |
| CentOS Stream 10 (ISO) | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 2 GiB memory, 10 GiB disk |
| openSUSE Leap 16.0 (ISO) | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 2 GiB memory, 16 GiB disk |
| FreeBSD 15.1 | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 7 GiB disk |
| Linux from a Disk Image | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| Linux from an ISO | 4 CPUs, 8 GiB memory, 64 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| macOS | 4 CPUs, 8 GiB memory, 64 GiB disk | 2 CPUs, 4 GiB memory, 32 GiB disk |
| macOS for Xcode | 4 CPUs, 8 GiB memory, 96 GiB disk | 2 CPUs, 8 GiB memory, 64 GiB disk |
| Windows 11 for Arm | 4 CPUs, 8 GiB memory, 64 GiB disk | 2 CPUs, 4 GiB memory, 64 GiB disk |
| Windows from Another App | 4 CPUs, 8 GiB memory, 64 GiB disk | 2 CPUs, 4 GiB memory, 4 GiB disk |
| Linux from Another App | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
| macOS from Another App | 4 CPUs, 8 GiB memory, 64 GiB disk | 2 CPUs, 4 GiB memory, 4 GiB disk |

- CPUs and memory can't exceed what your Mac has.
- A macOS restore image can need more than these minimums.
- A Linux disk must be at least as large as its disk image.

`osmates vm images` prints the same defaults.

## Get an installation file

OSMates downloads the Linux, macOS, and FreeBSD systems that New Machine lists. Other systems need a file:

- Windows needs Microsoft's Windows 11 Arm64 ISO and your own license.
- A macOS release other than Apple's newest for your Mac needs its IPSW file.
- Another Linux needs an Arm64 ISO or disk image. A disk image can also come from an HTTPS URL with its checksum.

Next, [install OSMates](/docs/install).
