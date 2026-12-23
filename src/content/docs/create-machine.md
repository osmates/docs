---
title: "Create a machine"
description: "OSMates downloads Linux, macOS, and FreeBSD for you. Windows needs an ISO you get from Microsoft first."
---

OSMates downloads Linux, macOS, and FreeBSD for you. Windows needs an ISO you [get from Microsoft](/docs/requirements#get-an-installation-file) first.

## Choose a system

The welcome window creates your first machine from what you use OSMates for, as [Set up OSMates](/docs/quickstart) explains. For each machine after that, choose a system here. Debian, at 303 MB, is the smallest download.

| System | In New Machine | You need | Guide |
|---|---|---|---|
| Linux server | Ubuntu, Debian, or Fedora, edition **Server** | Nothing | [Create a Linux server](/docs/linux) |
| Linux desktop | Ubuntu, Debian, or Fedora, edition **Desktop**, or Omarchy | Nothing | [Create a Linux desktop](/docs/linux-desktop) |
| Linux server from its ISO | Ubuntu or Fedora, edition **Server ISO**, or CentOS Stream or openSUSE Leap | Nothing | [Install Linux from an ISO](/docs/linux-iso) |
| Another Linux | Disk Image or ISO, from **ISO File** | An Arm64 ISO | [Install Linux from an ISO](/docs/linux-iso) |
| Linux from a disk image | Disk Image or ISO, from **Disk Image** | An Arm64 qcow2, RAW, or ASIF image | [Create a Linux server](/docs/linux#make-one-from-any-disk-image) |
| Windows 11 | Windows 11 | Microsoft's ISO for Arm | [Install Windows](/docs/windows) |
| macOS | macOS, or IPSW File for a restore image you have | Nothing | [Install and use macOS](/docs/macos) |
| FreeBSD 15.1 | FreeBSD | Nothing | [Create a FreeBSD machine](/docs/freebsd) |

Machines you [made into templates](/docs/templates) are listed first. To bring a machine from another app, see [Move a machine from another app](/docs/import-machine).

## In the app

1. Choose **File > New Machine**. It opens on Ubuntu, with its desktop chosen.
2. Select a system in the list. For a Linux distribution with several editions, choose one next to **Edition**.
3. If the system takes a file, click **Choose** beside it, or drag the file there.
4. Enter a **Name**, such as Build Server. For Windows, macOS, or a Linux desktop, also enter a **Password** and the same in **Verify**. User Name starts at your Mac's user name.
5. Click **Create**.

![New Machine listing Linux systems, each with its download size](../../assets/create-machine-systems.png)

**Uses** lists the CPUs, memory, and disk, and any choice that changes what the machine reaches or where it's saved. Everything else starts at a value that fits most machines. To change the host name, resources, network access, shared folders, engine, or any other setting, click **Customize**, then click **Done**.

The machine appears in the library while it downloads and installs, then starts with its window open, even if you quit OSMates. To leave it off, uncheck **Start when ready** before you click **Create**. A new macOS machine made while [two macOS machines](/docs/macos#run-two-macos-machines-at-once) run waits to start until one stops.

A Linux desktop and Linux from an ISO start on the OSMates engine, and a server on Apple Virtualization. A machine keeps its engine, as [What each system supports](/docs/engines#choose-an-engine-for-linux) explains. Linux and FreeBSD machines take your keys from `~/.ssh` for SSH, and a Linux server's password, under **Customize**, is optional.

## From a description

On a Mac with Apple Intelligence turned on, New Machine lists Describe It above the systems.

1. Select **Describe It**.
2. Type what you need, such as "a Linux box with 3D for a game engine", then click **Draft**. The system's form opens with the draft's settings.
3. Check each setting. The form says what it changed to fit your Mac.
4. If **Uses** asks for a folder, click **Customize**, then click **Choose Folder** beside the shared folder under **Shared Folders**, or remove it.
5. Click **Create**.

The draft runs on your Mac and sends nothing. You add what it leaves out: the ISO for Windows, and the password for Windows or a Linux desktop.

## From a file

Drag an ISO, IPSW, or disk image to the library or to New Machine's list of systems, or choose **File > Open**. New Machine shows the file's system with the file chosen. Dropping an ISO or IPSW on the Dock icon works too.

If you already changed the form, the file waits below it. Click **Open Instead** to replace the form with the file's.

## In Terminal

List the images, then create a machine named `dev` from the default image, Debian 13, and start it once it's made:

```sh
osmates vm images
osmates vm create dev --start
```

Without `--start`, the machine stays off. Add `--no-window` to start it with its window closed.

Quote a name with spaces. Its host name comes from it, as `build-server` here, unless you give `--host-name`:

```sh
osmates vm create "Build Server"
```

Pass the file with `--iso` for Windows or another Linux, `--ipsw` for macOS, or `--image` for a Linux disk image. Every option is in the [`vm create` reference](/docs/cli/vm/create).

Control-C cancels a creation in Terminal. Downloaded files stay for the next try.

## If creating a machine stops

The unfinished machine stays in the library, also after a restart. Select it to see why. If the file is unusable, click **Choose the File and Resume** or **Open Download Page**.

To resume it in Terminal, replace `<name>` with its name. If the command needs the file again, add `--iso`, `--ipsw`, or `--image` with its path.

```sh
osmates vm create <name> --resume
```

To give up, run `osmates vm delete <name>`.

Next, [find your way around](/docs/app).
