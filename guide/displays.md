# Use several displays

A Linux machine shows up to 4 displays, each in a window of its own, and can fill every screen of your Mac.

## Add displays

A Linux machine on the OSMates engine has up to 4 displays. On Apple Virtualization, more than one needs 3D acceleration, so macOS 27. Other machines have one, as [Limits](#limits) lists.

1. Choose **Machine > Machine Settings**, then click **Display**.
2. Choose a number in **Displays**.

A running machine gets the new displays at once. On Apple Virtualization, the number waits while 3D acceleration is off. In Terminal:

```sh
osmates vm set dev --displays 2
```

## Work across the displays

Each display opens in a window of its own, such as dev (Display 2). Type and point in any of them, and drag windows between displays. The keyboard stays with the guest as you click from one window to another.

Arrange the displays in the guest's display settings. Xfce puts a new display to the right of the others, or below where the row would pass 8192 pixels, and opens its display settings.

Until the guest agent runs, the pointer works on Display 1 only, and on Apple Virtualization on none. On a desktop other than X11, GNOME, KDE Plasma, and Hyprland, it stays on Display 1.

## Fill every screen of your Mac

Choose **View > Enter Full Screen on All Displays**. Each screen shows one display in full screen, up to 4, with Display 1 on the menu bar's screen. The guest arranges the displays as your Mac arranges its screens.

While it lasts, plugging in a screen adds a display. Unplugging one takes its display away, and the guest moves that display's windows to the others. Control-Command-F still acts on one window.

To leave, choose **View > Exit Full Screen on All Displays**. The machine goes back to its number of displays.

The command needs **Displays have separate Spaces**. Choose **Apple menu > System Settings**, click **Desktop & Dock** in the sidebar, then turn it on under **Mission Control**. The change takes effect after you log out.

With the toolbar shown in full screen, displays on screens one above another don't touch in the guest. To make them touch, turn off **View > Always Show Toolbar in Full Screen**.

## Size each display

Each display takes the size of its window. Resize a display's window, zoom it, or put it in full screen, and that display follows. The displays beside it move along, so a row of displays keeps touching.

With Retina on, each display after the first draws at its screen's scale: 2 on a Retina screen, 1 on another. Display 1 keeps the machine's scale, and Xfce keeps one scale for all, as [Displays and 3D in Linux](linux-graphics.md#use-more-than-one-display) shows.

Terminal and agents count displays from 0, so Display 2 is 1. To give it a size:

```sh
osmates vm resize dev 1920x1080 --scale 1 --display 1
```

Only Display 1's size stays with the machine. Another display takes its window's size again at the next start. A size set in Terminal or in the guest lasts until the machine stops.

Agents name a display the same way: `--display` in [Terminal](cli.md#click-and-type-in-a-machine), and `display` in the [MCP tools](agent-tools.md#screenshots-and-input).

## Limits

- A macOS machine has one display, the most Apple Virtualization gives it.
- Linux on Apple Virtualization has one display without 3D acceleration, and on macOS 26.
- Windows and FreeBSD machines have one display, the one their display drivers draw.
- Remote views and recordings show Display 1.
- One display can't show on two screens at once.
