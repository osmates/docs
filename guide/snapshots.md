# Save and restore a machine

Take a snapshot before you change a machine, and revert to it if the change goes wrong.

## Take and revert snapshots

1. Select the machine and choose **Machine > Take Snapshot**.
2. Enter a name. To save the running state too, select **Include memory**.
3. Click **Take Snapshot**.

To revert, choose **View > Snapshots** and select the snapshot. Click **Revert** on its row or in the inspector, then click **Revert** again to confirm. In Terminal:

```sh
osmates snapshot create dev --name clean --memory
osmates snapshot revert dev clean
```

Reverting discards everything since the snapshot. A running machine is turned off without a shutdown, which loses unfinished writes to shared folders. The current state is saved first, unless you turn off **Before Reverting** in **Snapshots** settings.

## Keep, rename, and delete snapshots

Choose **View > Snapshots**. Each row shows a snapshot's screen and name, when it was taken, what it holds besides the disk, and what took it. A pin marks a snapshot you keep. To change the order, choose from **Sort** in the toolbar.

![The Snapshots view, listing each snapshot's name, date, contents, origin, size, and Keep checkbox](../images/snapshots-list.png)

Select a snapshot, then:

- To keep it from automatic deletion, Control-click it and choose **Keep**, or turn on **Keep** in the inspector.
- To rename it, press Return.
- To see its screen in Quick Look, press Space.
- To delete it, press Delete and confirm.
- To copy its name, press Command-C.

The size on each row includes blocks shared with the machine's disk, so deleting frees less. Deleting It Frees in the inspector, the confirmation, and `osmates snapshot list dev` show what it frees.

## Schedule automatic snapshots

1. In the Snapshots view, click **Automatic Snapshots**. Machine Settings opens at **Snapshots**.
2. Set **While Running** to **Every Hour** or **Every Day**.
3. Choose whether to **Include Memory**, and how many to **Keep**.

OSMates also takes snapshots by itself, and deletes the oldest of each kind:

| Snapshot | Kept |
|---|---|
| Scheduled, or asked for by an agent | The newest, up to the Keep number, 5 by default |
| Before a revert, an update, or Windows drivers | The newest of each kind, up to the Keep number |
| A [roaming machine's](roaming.md#send-checkpoints) checkpoints, sent or received | The newest of each kind, up to the Keep number |
| At the start of an agent session | The newest 3 |
| Taken or kept by you | All of them |

While your Mac is hot or low on memory, a scheduled snapshot waits up to 30 minutes.

## Recover after an OSMates update

Before a machine first starts on a new OSMates version, it saves a `Before OSMates <version>` snapshot, or doesn't start. If the update breaks the machine, revert to that snapshot.

## Go back to an earlier version

1. Read the Changed section of your version in the [Changelog](https://osmates.com/changelog). It says whether older versions open the machines it started.
2. Choose **OSMates > Settings**, then click **Updates** in the sidebar. Turn off **Download and install updates automatically**.
3. From [the releases on GitHub](https://github.com/osmates/osmates/releases), download `OSMates-<version>.dmg` of the version you go back to.
4. Replace OSMates in Applications and open it. If machines are running, see [Update OSMates](update.md).
5. Revert each machine to `Before OSMates <newer version>`, then start it.
6. When the newer version is offered, click **Skip This Version**.

Replace the app before you revert, or the reverted machine starts on the newer version again.

## Let programs in a machine save and restore it

1. Choose **Machine > Machine Settings**, then click **Agents**.
2. Turn on **Programs in This Machine May Ask for Snapshots, Reverts and Restarts**.
3. In the machine, run `osmates-agent host` as root or an administrator, from an administrator command prompt on Windows.

Inside a Linux machine:

```sh
sudo osmates-agent host snapshot --name before-tests
sudo osmates-agent host revert before-tests
sudo osmates-agent host restart
```

The command exits with 0 when done, 1 when refused, and 3 if the machine was reverted while it waited. `revert` sees only snapshots taken from inside the machine. Find the requests in **Activity**, with **From** set to **Everyone**.

## Limits

- A snapshot needs 6 GiB of free space on the machine's volume. Temporary machines can't take one.
- A running machine pauses for a moment, and about half a second more per GiB of memory saved.
- A Windows snapshot with memory needs free space for the machine's memory plus 1 GiB.
- Memory isn't saved while a [USB device](usb.md) is attached, or in Linux with 3D acceleration on. Windows with 3D on [restarts its GPU](windows-graphics.md#suspend-with-3d-on) for it.
- A Linux machine with a display on Apple Virtualization saves memory only with its USB controller driver. See [Linux machine can't suspend or keep memory in a snapshot](known-issues.md#linux-machine-cant-suspend-or-keep-memory-in-a-snapshot).
- A running Windows machine with a fragmented disk can stall during the pause. See [Windows stalls around snapshots](known-issues.md#windows-stalls-around-snapshots).
