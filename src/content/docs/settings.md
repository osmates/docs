---
title: "Change a machine's settings"
description: "Each machine has its own hardware, display, sound, and device settings, apart from the app's settings."
---

Each machine has its own hardware, display, sound, and device settings, apart from the app's settings.

## Find a setting

Select the machine, choose **Machine > Machine Settings**, then click a pane in the sidebar. The window opens on the pane you used last for that machine.

| To change | Pane | Guide |
|---|---|---|
| Name and host name | General | [Rename a machine](/docs/rename) |
| CPUs, memory, Rosetta, Secure Boot, or nested virtualization | Hardware | [Run a hypervisor inside a machine](/docs/nested-virtualization) |
| A Windows machine's firmware | Hardware | [Update the firmware](/docs/windows-use#update-the-firmware) |
| Disk size | Storage | [Grow a disk](/docs/storage#grow-a-disk) |
| Display size, 3D, or HDR | Display | [Change the display](#change-the-display) |
| Speakers and microphone | Sound | [Hear and record sound](#hear-and-record-sound) |
| Sleep, login, and restarts | Power | [Start, pause, and stop machines](/docs/power) |
| Connection and network access | Network | [Check and change a machine's network](/docs/network), [Limit what a machine reaches](/docs/egress) |
| Shared folders and clipboard | Sharing | [Copy files and share folders](/docs/files) |
| Camera and security key | Devices | [Use your Mac's camera](/docs/camera), [Use a security key](/docs/security-key) |
| USB devices | USB | [Use USB devices](/docs/usb) |
| Snapshot schedule | Snapshots | [Save and restore a machine](/docs/snapshots#schedule-automatic-snapshots) |
| Agent recording, access, and credentials | Agents | [Review what an agent did](/docs/agent-history), [Keep tokens out of your machines](/docs/credentials) |

The sidebar lists only the panes the machine has, and every machine has General. Display needs a display, Sound needs sound, and Devices needs a camera or a security key. [What each system supports](/docs/engines) lists which machines have them.

To find a setting, type in **Search** at the top of the sidebar, or press Command-F. Results come from this machine's settings and replace the panes as you type, each under its pane's name. Select one to open its pane with the setting in view. Press Escape to see the panes again.

To return to the pane you saw before, click **Back** in the toolbar or press Command-Left Bracket. To go forward again, click **Forward** or press Command-Right Bracket. App settings are in [Find your way around](/docs/app#change-osmates-settings).

## Change CPUs and memory

Shut the machine down before you change CPUs, memory, the connection, disk size, or processor name. Sound, sharing, power, the camera, and network access change while it runs.

1. Select the machine, choose **Machine > Machine Settings**, then click **Hardware**.
2. Set **CPUs** and **Memory**, within what your Mac has.

```sh
osmates vm set dev --cpus 4 --memory 8G
```

The defaults depend on the system, as [Requirements](/docs/requirements#what-each-machine-gets) lists.

## Change the display

Windows and macOS machines start at 2880 x 1800 pixels at 200%. Resizing the machine's window changes the size to fit.

1. Select the machine, choose **Machine > Machine Settings**, then click **Display**.
2. Choose a size under **Size**. For another size, choose **Custom**, enter a **Width** and **Height** in pixels, then click **Change**.

Linux and Windows widths go in steps of 8. Windows and Linux machines also have a Retina switch, and Windows takes a new scale at your next sign-in. A suspended machine can't change its display.

```sh
osmates vm resize dev 1920x1200 --scale 1
```

Windows goes up to 16,777,216 pixels in all, so a 6K display gets 5456 x 3072, scaled to fit. For Linux sizes and Retina, see [Displays and 3D in Linux](/docs/linux-graphics), and for Windows' 3D, [3D in Windows](/docs/windows-graphics).

A Linux machine also has **Displays**, up to 4, which a running machine takes at once, as [Use several displays](/docs/displays) explains.

## Hear and record sound

Machines with sound play it through your Mac's default output. The microphone is off on every new machine and clone, and the guest records silence until you turn it on.

1. Select the machine, choose **Machine > Machine Settings**, then click **Sound**. The machine's toolbar has **Sound** too.
2. Turn on **Microphone**, or mute the machine.
3. If you see a request for microphone access, click **Allow**.

```sh
osmates vm set dev --no-mute --microphone
```

Machines on the OSMates engine apply a change while they run. On Apple Virtualization, shut the machine down and start it again to apply a change. For a suspended machine, first run `osmates vm stop dev --discard`. Until then, turning the microphone off doesn't stop the recording.

The guest records silence while that request is open, after you refuse it, and while an agent drives the machine. Machines that agents create or clone start muted. On Apple Virtualization, an agent [can't drive](/docs/agent-control#if-an-agent-cant-take-control) a machine that hears your microphone.

`osmates vm info dev` shows the sound settings and what this run plays and records.
