---
title: "What each system supports"
description: "What a machine can do depends on its system and on the engine that runs it."
---

What a machine can do depends on its system and on the engine that runs it.

OSMates has two engines. The OSMates engine is OSMates' own virtual machine monitor. Apple Virtualization is the one built into macOS.

## Which engine runs a machine

- Windows and FreeBSD run on the OSMates engine.
- macOS runs on Apple Virtualization.
- Linux desktops and Linux from an ISO run on the OSMates engine. The desktops are Ubuntu 26.04 LTS Desktop, Debian 13 Desktop, Omarchy, and Fedora Workstation.
- Linux servers run on Apple Virtualization: Debian, Ubuntu, and Fedora from the library, the server ISOs, the image for agents, disk images, and imported machines.

A desktop, Linux from an ISO, or a server from the library can run on the other engine. Choose it under **Engine** in **Customize** when you [create the machine](/docs/create-machine#in-the-app), or with `--engine` in Terminal. You can't change a machine's engine later.

## Choose an engine for Linux

The OSMates engine has 3D acceleration on every macOS that OSMates runs on, a camera, a security key, up to 4 [displays](/docs/displays), and keys at the boot menu. Apple Virtualization has Rosetta for x86_64 programs. On macOS 27, it adds Secure Boot, and 3D acceleration with up to 4 displays.

On macOS 26, a Linux machine gets Rosetta or 3D acceleration, not both, and Apple Virtualization shows one display. Choose Apple Virtualization for a desktop only when you need Rosetta, or Secure Boot on macOS 27.

## Features by system

| Feature | Windows | Linux, OSMates engine | Linux, Apple Virtualization | macOS | FreeBSD |
|---|---|---|---|---|---|
| Sound | Yes | Yes | Desktops | Yes | Yes |
| Microphone switch takes effect | At once | At once | At the next start | At the next start | At once |
| [Your Mac's camera](/docs/camera) | Yes | Yes | No | No | No |
| [Security key](/docs/security-key) | Yes | Yes | No | No | No |
| [USB devices](/docs/usb), macOS 27 | 8 USB 3 and 8 others at once | 8 USB 3 and 8 others at once | With a display, or after a restart | Yes | 8 USB 3 and 8 others at once |
| USB cameras, microphones, and Bluetooth adapters | Yes | Yes | Can be refused | Can be refused | Not tested |
| Your Mac's battery | Yes | Yes | No | No | Yes |
| Back and forward mouse buttons | Yes | Yes | No | No | Yes |
| Processor Name setting | Yes | Yes | No | No | Yes |
| Secure Boot | Always on | No | Yes, a setting, macOS 27 | Not applicable | No |
| TPM 2.0 | Yes | No | No | No | No |
| Rosetta for x86_64 programs | Not applicable | No | Yes, a setting | Not applicable | No |
| 3D acceleration | Yes, on by default: Direct3D and Vulkan | Yes, with a display | Yes, with a display, macOS 27 | Metal | No |
| Keys at the boot menu with 3D on | Yes | Yes | No | Not applicable | Not applicable |
| Suspend, and memory in snapshots | Yes, 3D restarts the GPU | Yes, with 3D off | Yes, with 3D off | Yes | Yes |
| [Displays](/docs/displays) | 1 | Up to 4 | Up to 4 with 3D acceleration, macOS 27; 1 without | 1 | 1 |
| Nested virtualization, M3 or later | Yes | Yes | Yes | No | No |
| Network activity with Open access | Shown | Shown | Not shown | Not shown | Shown |
| [Credentials](/docs/credentials) with Open access | Yes | Yes | No | No | No credentials |
| Viewed from another Mac or a browser | Yes | Yes, Wayland too | Yes, Wayland once you [allow it](/docs/remote#let-a-wayland-desktop-send-its-screen) | Yes | Yes |
| Clipboard with your Mac | Text, images, and files | Plain text | Plain text | Text, images, and files | No |
| Files dragged to or from the window | Yes | No | No | Yes | No |
| Shared folders | Yes | Yes | Yes | Yes | No |

A cell that says macOS 27 needs macOS 27 or later on your Mac. No machine can suspend or keep memory in a snapshot while a USB device from your Mac is attached. A Windows machine also can't on its basic display.

## Other differences

- The OSMates engine sends every key. Apple Virtualization without 3D acceleration sends only the keys an Apple keyboard has.
- On the OSMates engine, a machine's window can capture the pointer.
- On the OSMates engine, a disc goes in or out while the machine runs. On Apple Virtualization, only a macOS machine, one with a display, or one that started with a disc can do that.
- Switch a running machine on Apple Virtualization from Open to Allowed Destinations Only, and it has no network until it restarts. See [Limit what a machine reaches](/docs/egress).
