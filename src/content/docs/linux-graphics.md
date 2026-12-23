---
title: "Displays and 3D in Linux"
description: "With a display, a Linux machine can use your Mac's GPU for 3D, draw at Retina resolution, and show more than one display."
---

With a display, a Linux machine can use your Mac's GPU for 3D, draw at Retina resolution, and show more than one display.

## Draw sharp on a Retina screen

Without Retina, a Linux display draws one pixel per point, which looks large and soft in a Retina window. With Retina on, it draws two.

To turn it on, choose **Machine > Machine Settings**, click **Display**, then turn on **Retina**. In Terminal, resize at a scale of 2:

```sh
osmates vm resize dev 2880x1800 --scale 2
```

At scale 2, the height must be even. Widths go in steps of 8, up to 4088 by 4095 pixels.

| Desktop | With Retina on |
|---|---|
| Hyprland in Omarchy | Draws at twice the size. Omarchy starts with Retina on. |
| GNOME | Draws at twice the size on the OSMates engine. On Apple Virtualization it does with 3D acceleration on, and stays small without it. |
| KDE Plasma | Draws at twice the size on the OSMates engine. |
| Xfce | Keeps its own scale and looks small. Debian 13 Desktop starts with Retina off. |

## Use 3D acceleration

With 3D acceleration, programs draw on your Mac's GPU through Mesa's virgl driver. They get OpenGL ES 3.0 and desktop OpenGL 2.1, with S3TC compressed textures. With Mesa's Venus driver installed, they get Vulkan too.

On Apple Virtualization, Venus needs Linux 7.2 and Mesa 26.2.4 or later. On the OSMates engine, it works with any kernel. With an older kernel, the first start shows **Vulkan Off Until Restart** in the machine's window, and Venus works from the next start. Debian 13 draws Vulkan windows in software, as [Vulkan programs fail on Debian 13](/docs/known-issues#vulkan-programs-fail-on-debian-13) explains.

| Engine | 3D acceleration |
|---|---|
| OSMates engine | On macOS 26.4 and later. |
| Apple Virtualization | On macOS 27 or later. On macOS 26, the switch stays off, and a machine made with it on starts on the software display. |

Ubuntu 26.04 LTS Desktop, Debian 13 Desktop, Omarchy, and Fedora Workstation start with it on, on the OSMates engine, as [Create a Linux desktop](/docs/linux-desktop#choose-the-engine) explains. For another machine with a display:

1. Shut the machine down.
2. Choose **Machine > Machine Settings**, then click **Display**.
3. Turn on **3D Acceleration**, then start the machine. In the guest, `eglinfo -B` names `virgl` as the renderer.

In Terminal, run `osmates vm set dev --3d` while the machine is shut down. `--no-3d` turns it off and returns to the software display, as the machine does if the GPU can't start. To create a server with 3D on the OSMates engine:

```sh
osmates vm create box --display 1600x900 --3d --engine hypervisor
```

### Add Vulkan to Omarchy

Omarchy doesn't install Mesa's Venus driver. In a terminal in the guest, update Omarchy, which refuses `pacman -Syu`, then install the driver:

```sh
omarchy update
sudo pacman -S --needed vulkan-virtio vulkan-tools
```

`vulkaninfo --summary` then names a Venus device. Vulkan programs and GTK 4 apps started after that draw on your Mac's GPU.

## Use more than one display

A Linux machine has up to 4 displays, each in a window of its own, and can fill every screen of your Mac. On Apple Virtualization, more than one needs 3D acceleration. [Use several displays](/docs/displays) explains how to add them and size each one.

On screens of different scales, each desktop scales its displays as follows:

| Desktop | Displays on a Retina screen and a standard one |
|---|---|
| GNOME, KDE Plasma, Hyprland | Each display at its screen's scale |
| Xfce | One scale for every display, so one of them shows scaled |

## Limits

| With 3D acceleration on | Apple Virtualization | OSMates engine |
|---|---|---|
| Keyboard and pointer | Once the guest agent runs | From the firmware's screen on |
| [Displays](/docs/displays) | Up to 4, each taking the pointer once the guest agent runs | Up to 4, Display 1 taking the pointer before the guest agent runs |
| Boot menu | Takes no keys | Works |

- A machine with 3D on can't suspend or keep its memory in a snapshot. Automatic snapshots save its disks only.
- Memory saved while 3D was off resumes on the software display until the next restart.
- Desktop OpenGL stops at 2.1. For a program that needs more, set `LIBGL_ALWAYS_SOFTWARE=1`.
- All Vulkan programs of a machine share a memory limit: half of your Mac's memory, or more if the machine's own memory leaves more free. Past it, the program that holds the most loses its GPU.
- Your Mac keeps the compiled Vulkan shaders of the 16 machines whose 3D ran last. Deleting a machine or reverting it to a snapshot clears them, so a program compiles its shaders again at its next start.
- A machine's compiled Vulkan shaders take 4 GiB at most. When its programs write more, they lose their GPU and the shaders start again empty.
- To use the boot menu on Apple Virtualization, turn 3D acceleration off first.
