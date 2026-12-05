# Create a machine

OSMates downloads Linux, macOS, and FreeBSD for you. Windows needs an ISO you [get from Microsoft](requirements.md#get-an-installation-file) first.

## Choose a system

If you're not sure, choose Debian. At 303 MB it's the smallest download.

| System | You need | Guide |
|---|---|---|
| Debian, Ubuntu, Fedora Cloud | Nothing | [Create a Linux server](linux.md) |
| Debian Desktop, Omarchy, Fedora Workstation | Nothing | [Create a Linux desktop](linux-desktop.md) |
| Ubuntu Server, Fedora Server, CentOS Stream, openSUSE Leap | Nothing | [Install Linux from an ISO](linux-iso.md) |
| Another Linux | An Arm64 ISO | [Install Linux from an ISO](linux-iso.md) |
| Linux from a disk image | An Arm64 qcow2, RAW, or ASIF image | [Create a Linux server](linux.md) |
| Windows 11 | Microsoft's ISO for Arm | [Install Windows](windows.md) |
| macOS | Nothing | [Install and use macOS](macos.md) |
| FreeBSD 15.1 | Nothing | [Create a FreeBSD machine](freebsd.md) |

Machines you [made into templates](templates.md) are listed first. To bring a machine from another app, see [Move a machine from another app](import-machine.md).

## In the app

1. Choose **File > New Machine**.
2. Select a system, then click **Continue**.
3. Enter a name. For Windows, macOS, or a Linux desktop, enter a password too.
4. For Linux, check **Engine**. A desktop and Linux from an ISO start on **OSMates**, and a server on **Apple Virtualization**.
5. Click **Create**.

![New Machine listing Linux systems, each with its download size](../images/create-machine-systems.png)

The machine appears in the library while it downloads and installs, then starts with its window open, even if you quit OSMates. To leave it stopped, uncheck **Start when ready** before you click **Create**. While two machines run on OSMates Free, it [waits for one to stop](power.md#start-a-machine).

Linux and FreeBSD machines take your keys from `~/.ssh` for SSH, and a Linux server's password is optional. A machine keeps its engine, as [What each system supports](engines.md#choose-an-engine-for-linux) explains.

## From a description

On a Mac with Apple Intelligence turned on, New Machine has a Describe the Machine field above the systems.

1. Type what you need, such as "a Linux box with 3D for a game engine", then click **Draft**.
2. Check each setting. The form says what it changed to fit your Mac.
3. Choose a folder for each shared folder it suggests, or remove it.
4. Click **Create**.

The draft runs on your Mac and sends nothing. You add what it leaves out: the ISO for Windows, and the password for Windows or a Linux desktop.

## From a file

Drag an ISO, IPSW, or disk image to the library, or choose **File > Open**. New Machine opens with the file selected. Dropping an ISO or IPSW on the Dock icon works too.

## In Terminal

List the images, then create a machine named `dev` from the default image, Debian 13, and start it once it's made:

```sh
osmates vm images
osmates vm create dev --start
```

Without `--start`, the machine stays stopped. Add `--no-window` to start it with its window closed. Pass the file with `--iso` for Windows or another Linux, `--ipsw` for macOS, or `--image` for a Linux disk image. Every option is in the [`vm create` reference](https://osmates.com/docs/cli/vm/create).

Control-C cancels a creation in Terminal. Downloaded files stay for the next try.

## If creating a machine stops

The unfinished machine stays in the library, also after a restart. Select it to see why. If the file is unusable, click **Choose the File and Resume** or **Open Download Page**.

To resume it in Terminal, replace `<name>` with its name. If the command needs the file again, add `--iso`, `--ipsw`, or `--image` with its path.

```sh
osmates vm create <name> --resume
```

To give up, run `osmates vm delete <name>`.

Next, [find your way around](app.md).
