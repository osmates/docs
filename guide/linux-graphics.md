# Displays and 3D in Linux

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

With 3D acceleration, programs draw on your Mac's GPU through Mesa's virgl driver. They get OpenGL ES 3.0 and desktop OpenGL 2.1. Linux 7.2 with Mesa 26.2.4 or later also gets Vulkan 1.4, through Mesa's Venus driver. Debian 13 has neither and stays on OpenGL.

| Engine | 3D acceleration |
|---|---|
| OSMates engine | On macOS 26.4 and later. |
| Apple Virtualization | On macOS 27 or later. On macOS 26, the switch stays off, and a machine made with it on starts on the software display. |

Debian 13 Desktop, Omarchy, and Fedora Workstation start with it on, on the OSMates engine, as [Create a Linux desktop](linux-desktop.md#choose-the-engine) explains. For another machine with a display:

1. Shut the machine down.
2. Choose **Machine > Machine Settings**, then click **Display**.
3. Turn on **3D Acceleration**, then start the machine. In the guest, `eglinfo -B` names `virgl` as the renderer.

In Terminal, run `osmates vm set dev --3d`. `--no-3d` returns to the software display at the next start, as the machine does if the GPU can't start. To create a server with 3D on the OSMates engine:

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

A Linux machine has up to 4 displays, each in its own window. On Apple Virtualization, more than one needs 3D acceleration, so macOS 27. Without it, the machine has one display, and **Displays** in Machine Settings says why.

1. Choose **Machine > Machine Settings**, then click **Display**.
2. Choose a number in **Displays**.

A running machine gets the new displays at once, as monitors plugged in. In Terminal, run `osmates vm set dev --displays 2`. On Apple Virtualization, the number stays while 3D acceleration is off, for when you turn it on.

Type and point in any display's window, and drag windows from one display to another. Arrange the displays in the guest's display settings.

On Xfce, a new display goes to the right of the others, or below them where the row would pass 8192 pixels. Xfce also opens its display settings for it.

Until the guest agent runs, the pointer works on Display 1 only, and on Apple Virtualization on none. It stays on Display 1 on a desktop other than X11, GNOME, KDE Plasma, and Hyprland.

## Size each display

Each display takes the size of its window. Resize a display's window, zoom it, or put it in full screen, and that display follows. The displays beside it move along, so a row of displays keeps touching.

With Retina on, each display after the first draws at its screen's scale: 2 on a Retina screen, 1 on another. GNOME, KDE Plasma, and Hyprland scale each display on its own. Xfce keeps one scale for every display. Display 1 keeps the machine's scale.

To give one display a size in Terminal, name it counted from 0, so Display 2 is 1:

```sh
osmates vm resize dev 1920x1080 --scale 1 --display 1
```

Only Display 1's size stays with the machine. Each other display's window keeps the size you gave it, and at the next start the display takes that size again. A size set in Terminal or in the guest's display settings lasts until the machine stops.

## Limits

| With 3D acceleration on | Apple Virtualization | OSMates engine |
|---|---|---|
| Keyboard and pointer | Once the guest agent runs | From the firmware's screen on |
| Boot menu | Takes no keys | Works |

- A machine with 3D on can't suspend or keep its memory in a snapshot. Automatic snapshots save its disks only.
- Memory saved while 3D was off resumes on the software display until the next restart.
- Desktop OpenGL stops at 2.1. For a program that needs more, set `LIBGL_ALWAYS_SOFTWARE=1`.
- To use the boot menu on Apple Virtualization, turn 3D acceleration off first.
