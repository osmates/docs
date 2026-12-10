# 3D in Windows

A Windows machine draws Direct3D 11 and Vulkan on your Mac's GPU, unless you turn 3D acceleration off.

## What runs on the GPU

Every Windows machine with a display has 3D acceleration on, including machines made with an earlier version of OSMates. At each start, the guest agent checks the GPU's driver and installs it when it's missing. The driver is Microsoft-signed, so Secure Boot stays on and Windows needs no test mode.

| Program | With 3D acceleration |
|---|---|
| Direct3D 11, Arm64, x64, or x86 | Your Mac's GPU, up to feature level 11_1 |
| Vulkan | Your Mac's GPU, Vulkan 1.4 |
| Edge and WebView2 | WebGL on your Mac's GPU |
| Direct3D 12 and Direct3D 9 | No device yet, so programs that need them fail to start |

Device Manager lists the GPU as **Red Hat VirtIO GPU 3D controller**.

## Turn 3D acceleration off

Turn it off if Windows shows a black or frozen screen, or a program needs Direct3D 12 or 9.

1. Shut the machine down.
2. Choose **Machine > Machine Settings**, then click **Display**.
3. Turn off **3D Acceleration**, then start the machine.

In Terminal, run `osmates vm set win --no-3d`, and `--3d` to turn it on again. With it off, Windows runs Direct3D 9, 11, and 12 in software with WARP, up to feature level 12_1. OpenGL is 1.1, or 4.6 with Microsoft's compatibility pack.

At the next start, the guest agent removes the 3D driver. Until it does, the display can show Basic Display for a few seconds.

To create a machine with it off, add `--no-3d` to `osmates vm create`.

## Suspend with 3D on

A suspend, or a snapshot with memory, stops the GPU in Windows first. The guest agent does it, then starts the GPU again once the machine runs. Every program that draws with Direct3D or Vulkan loses its GPU, as after a driver update, and that's most open apps, since Windows' own apps draw with Direct3D too. Notepad, Paint, Settings, Terminal and File Explorer windows quit, so save your work first. Windows starts its taskbar, Start and Search again by itself.

Edge keeps running, but it draws with Windows' software renderer until you quit and reopen it. A page that used WebGL loses it until you reload the page.

After a resume, the desktop stays black while Windows starts its shell again, usually for 5 to 15 seconds. Now and then it takes up to a minute and a half, while Explorer waits to set up its taskbar. It ends by itself, and pressing keys doesn't speed it up.

Automatic snapshots save the disks only, so your programs keep their GPU.

## Limits

- A suspend or a snapshot with memory needs the guest agent. Without it, `osmates vm suspend` refuses and says why.
- A paused machine can't suspend or keep its memory in a snapshot. Resume it first.
- If the GPU stops answering for 2 seconds, Windows resets it, and the program sees its device removed. If it stays stuck, Windows stops with bugcheck `0x116` and restarts.
- Without the guest agent, the driver isn't installed, and Windows draws in software as with 3D off.
