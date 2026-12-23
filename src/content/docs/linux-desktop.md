---
title: "Create a Linux desktop"
description: "Ubuntu, Debian, Omarchy, and Fedora Workstation run a Linux desktop in the machine's window."
---

Ubuntu, Debian, Omarchy, and Fedora Workstation run a Linux desktop in the machine's window.

## Choose a desktop

| System | Desktop | `--image` | Download |
|---|---|---|---|
| Ubuntu 26.04 LTS Desktop | GNOME on Wayland, with Firefox | `ubuntu-26.04-desktop` | 928 MB, then 1.7 GB of packages |
| Debian 13 Desktop | Xfce on X11, with Firefox ESR | `debian-13-desktop` | 303 MB, then 331 MB of packages |
| Omarchy | Hyprland on Arch Linux | `omarchy` | 6.1 GB |
| Fedora Workstation 44 (ISO) | GNOME | `fedora-44-workstation-iso` | 1.2 GB, then packages from Fedora's mirrors |

Ubuntu, Debian, and Fedora install from the network: Ubuntu in about 20 minutes, Debian in about 10, and Fedora in up to an hour on a slow mirror. Ubuntu's packages include Firefox's snaps from the Snap Store, and Software Updater may offer updates when you first sign in. Omarchy installs a minute or two after its download.

OSMates checks each download against the vendor's checksum, and later machines reuse it. For Omarchy, a volume other than the image cache's needs room for a 6.1 GB copy too.

## Choose the engine

A desktop runs on the OSMates engine, which draws it on your Mac's GPU on macOS 26 and macOS 27. It also gets sound, a camera, a security key, up to 4 [displays](/docs/displays), and keys at the boot menu. It has no Rosetta or Secure Boot.

Apple Virtualization is the other choice under **Engine** in **Customize**, for Rosetta to run x86_64 programs, or Secure Boot on macOS 27. On macOS 27, it also draws on your Mac's GPU, with up to 4 displays. On macOS 26, it draws the desktop in software, on one display.

A desktop keeps its engine. One made on Apple Virtualization starts on the software display on macOS 26. For 3D there, create a new desktop and copy your files over a [shared folder](/docs/files). [What each system supports](/docs/engines) compares the engines.

Debian 13 Desktop gets OpenGL on the GPU. With `mesa-vulkan-drivers` installed, it also gets Vulkan on the GPU on the OSMates engine, but Vulkan windows draw in software. See [Vulkan programs fail on Debian 13](/docs/known-issues#vulkan-programs-fail-on-debian-13).

## Create the desktop

1. Choose **File > New Machine**. It opens on Ubuntu 26.04 LTS Desktop.
2. For another desktop, select **Debian** or **Fedora** and set **Edition** to **Desktop**, or select **Omarchy**.
3. Enter a **Name**, then the password in **Password** and **Verify**. User Name starts at your Mac's user name.
4. To run it on Apple Virtualization, click **Customize**, set **Engine** to **Apple Virtualization**, then click **Done**.
5. Click **Create**. The desktop starts with its window open once it's made.

To create an Ubuntu desktop in Terminal and start it once it's made, pipe the password in:

```sh
printf '%s\n' "$PASSWORD" | osmates vm create desk --image ubuntu-26.04-desktop --password-stdin --start
```

OSMates sends the guest a hash of the password and keeps neither. Add `--engine virtualization` for Apple Virtualization. For a second desktop with the same setup and password, clone the first with `osmates vm clone desk desk-2`. The clone keeps the engine and doesn't install the desktop again.

## Sign in and out

Each desktop signs in to your account at every start, so AI agents find it ready. Your password unlocks the screen and answers admin prompts. It signs you in at the login screen and the text console. SSH takes your keys only, and sudo asks for no password.

On Debian 13 Desktop, **Log Out** and **Switch User** leave the login screen, where your password signs you in. Omarchy signs in again after you log out.

## Lock the screen

A desktop locks only when you lock it, and never sleeps. Your password unlocks it.

| Desktop | Lock |
|---|---|
| Ubuntu 26.04 LTS Desktop | Super+L |
| Debian 13 Desktop | Ctrl+Alt+L |
| Omarchy | Super+Ctrl+L |
| Fedora Workstation | Super+L |

## Turn on the lock screen of an older desktop

A desktop whose creation didn't ask for a password has none, and its lock screen is off. Connect with `osmates ssh desk`, then set a password with `sudo passwd "$USER"`.

On Debian 13 Desktop, install the screen locker, then log out and sign in:

```sh
sudo rm /etc/apt/preferences.d/osmates-desktop
sudo apt-get install light-locker
```

On Omarchy:

1. Run `omarchy plugin enable omarchy.lock`.
2. Remove the `hl.unbind("SUPER + CTRL + L")` line from `~/.config/hypr/bindings.lua`.
3. Remove the `"system.lock"` entry from `~/.config/omarchy/extensions/omarchy-menu.jsonc`.

## Work in Omarchy

Resize the window to change Hyprland's resolution. Omarchy starts at 2880 × 1800 with [Retina](/docs/linux-graphics#draw-sharp-on-a-retina-screen) on, so text stays sharp.

Run desktop programs with `osmates vm exec desk --desktop`. Omarchy ignores the power button. Stop it from the window or with `osmates vm stop desk`, which use the guest agent.

## Let an AI agent use the desktop

AI agents read and press controls with the `screen_elements` and `element_action` tools. In Terminal, use `osmates vm elements desk` and `osmates vm act`. Some controls come without a position, as [Linux controls have no position](/docs/known-issues#linux-controls-have-no-position) explains.
