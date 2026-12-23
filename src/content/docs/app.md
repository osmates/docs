---
title: "Find your way around"
description: "The library window lists your machines, and its menus, the menu bar item, and Settings hold everything else."
---

The library window lists your machines, and its menus, the menu bar item, and Settings hold everything else.

## Find a machine

Select a machine in the library's sidebar. To filter by name, host name, system, state, or agent, type in **Search Machines**. To change a name, see [Rename a machine](/docs/rename).

The sidebar groups machines under Machines, then Templates, Temporary, and Not in Library when they have any. Temporary machines are deleted when they stop. Not in Library holds running machines opened from a spec file.

Below the machines, Agents holds permissions, credentials, activity, and recordings, as in [Control what an agent can do](/docs/agent-access). Remote Macs lists [Macs you paired](/docs/remote).

To start a machine or open its window, double-click it. A running machine without a display opens in Terminal. If you close the library, choose **Window > Library**.

## Act on a machine

Select a machine, then open the **Machine** menu. Actions the machine's state doesn't allow are dimmed. Control-click a machine to see only the ones that apply now.

The toolbar has New Machine, a switch between Overview and Snapshots, Machine Settings, Inspector, and the search field.

To delete a machine with its disk and snapshots, which you can't undo, choose **Machine > Delete Machine**.

## Read a machine's Overview

Select a machine, then click **Overview** in the toolbar. The page starts with the machine's last screen, then its name, system, and state.

Click the button beside the name for the next step: **Start**, **Resume**, or **Open** for the machine's window. A machine without a display has Open in Terminal instead. Below it are any problems that need you, each with its button. Then come the agent that uses the machine, and an ssh command and addresses under **Connect**.

To see usage, storage, the disc drive, and the system, CPUs, memory, keyboards, and account, click **Inspector** in the toolbar. A clone or an import also shows its source and what stays behind there. See [Manage disk space](/docs/storage#see-what-machines-take).

## Use the menu bar

1. Choose **OSMates > Settings**, then click **General** in the sidebar.
2. Turn on **Show OSMates in the menu bar**.

The menu bar item lists running machines with their actions, and a Start menu of the machines that are off. Questions from agents wait at its top. With the item on, closing the library keeps OSMates open in the Dock.

## Change OSMates settings

Choose **OSMates > Settings**, then click a pane in the sidebar. Settings opens on the pane you used last.

| Pane | Settings |
|---|---|
| General | The menu bar, quitting machines, and the [background service](/docs/install#start-the-background-service) |
| Account | Your [edition](/docs/editions) and [account](/docs/account) |
| Agents | [Agent apps](/docs/agents) |
| Command Line | The [`osmates` command](/docs/install#add-the-command-line) and [ssh by name](/docs/ssh#reach-machines-by-name) |
| Remote | [Paired Macs](/docs/remote), connections, and tokens |
| Storage | [Time Machine](/docs/volumes#back-up-machines-with-time-machine) and [downloaded images](/docs/volumes#keep-downloaded-images-on-another-drive) |
| Updates | [Automatic updates](/docs/update) |
| Privacy | [Crash reports and usage statistics](/docs/diagnostics) |

To find a setting, type in **Search** at the top of the sidebar, or press Command-F. Results replace the panes as you type, each under its pane's name. Select one to open its pane with the setting in view. Press Escape to see the panes again.

To return to the pane you saw before, click **Back** in the toolbar or press Command-Left Bracket. To go forward again, click **Forward** or press Command-Right Bracket.

A machine's own settings are in [Change a machine's settings](/docs/settings).

## Manage notifications

OSMates notifies you when a creation finishes, space or memory runs low, or a machine stops responding or doesn't start. Agent questions, workspace diffs, updates that need you, and a [new version of OSMates](/docs/update#see-when-an-update-is-out) also notify you.

Click a notification to see what it's about, such as the machine or the new version's release notes. The same notification appears at most once every 30 minutes. To change how they look, choose **Apple menu > System Settings**, click **Notifications** in the sidebar, then click **OSMates**.

## If the library can't reach the background service

The library shows the service's problem in place of your machines, and machine actions stay dimmed. Click the button under it:

| The library shows | Click |
|---|---|
| Background Service Is Off | **Turn On** |
| Allow OSMates in System Settings | **Open Login Items Settings**, then turn on **OSMates** and return to OSMates |
| Background Service Didn't Start | **Try Again** |
| OSMates Is Missing a Part | **Open Download Page**, then [install OSMates](/docs/install) again |
| Background Service Isn't Responding | **Try Again**, or **Collect Diagnostics** to [report a problem](/docs/report-a-problem) |

To see the same problem and button in Settings, choose **OSMates > Settings**, then click **General** in the sidebar.
