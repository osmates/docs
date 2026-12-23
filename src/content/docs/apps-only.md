---
title: "Use Windows apps in their own windows"
description: "With Apps Only, each Windows app shows in its own Mac windows, with its own Dock icon, and the Windows desktop stays hidden."
---

With Apps Only, each Windows app shows in its own Mac windows, with its own Dock icon, and the Windows desktop stays hidden.

Apps Only works for Windows machines on the OSMates engine, with the guest agent running and someone signed in.

## Show apps only

Choose **View > Show Apps Only**, or click **Apps Only** in the toolbar. The machine window hides, and each open Windows window becomes a window on your Mac, in the same place on the screen. In Terminal:

```sh
osmates vm apps-only win on
```

The guest's desktop takes the size of your Mac's screen, without the menu bar and the Dock. A maximized window fills what a Mac window would.

## Open apps from the Dock and Spotlight

Each app in the Windows Start menu gets an app on your Mac, in `~/Applications/OSMates/<machine>`, where `<machine>` is the machine's name. Open it from Spotlight, the Apps view, or Finder. Drag it to the Dock to keep it there.

Opening one starts the machine if it's off, shows apps only, and opens the Windows app. If nobody is signed in to Windows yet, the sign-in screen shows first, where the desktop goes; sign in there and the app opens. Its icon has the OSMates icon in the corner.

To open an app without its own Mac app, Control-click the machine's Dock icon and choose **Open App**. Windows of such apps stay under the machine's Dock icon.

To keep these apps out of your Applications folder, choose **Machine > Machine Settings**, click **Display**, and turn off **Add Apps to the Applications Folder**. In Terminal:

```sh
osmates vm set win --no-app-launchers
```

## Work with app windows

Move and resize a window by its Windows title bar and edges. Minimize it with its own button or Command-M. Command-Tab and Command-` switch between apps and windows as for any Mac app.

Command-Q quits the Windows app, which can ask to save first. Shortcuts follow **I/O > Keyboard Shortcuts**, as [Use the keyboard and shortcuts](/docs/keyboard) explains. The clipboard works as [Share the clipboard](/docs/files#share-the-clipboard) explains, with any app window in front.

## Show the whole desktop

Choose **View > Show Desktop** in any app's menu bar, or **Show Desktop** in the machine's Dock menu. The machine window comes back with the whole Windows desktop. In Terminal:

```sh
osmates vm apps-only win off
```

The lock screen, the sign-in screen, and an administrator prompt show the whole desktop until you finish there.

## Limits

- Apps Only uses one screen of your Mac, the one with the machine window.
- The Windows taskbar, notification area, and system tray don't show.
- Control Panel windows show under File Explorer's Dock icon, as they're File Explorer windows.
- An app that runs as administrator shows, and Command-Tab brings it forward, but OSMates can't move or resize it from your Mac. Use its Windows title bar and edges.
- Windows draws each app's pixels, so a window can look like anything, a Mac dialog included. Check the app's name in the menu bar.

## If a key beeps

Windows didn't give the app the keyboard within a second, as when the app is busy. Click inside the app's window, then type again.
