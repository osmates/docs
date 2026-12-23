---
title: "Update OSMates"
description: "See when a new version of OSMates is out, install it, choose whether betas come too, and finish an update while machines run."
---

See when a new version of OSMates is out, install it, choose whether betas come too, and finish an update while machines run.

## See when an update is out

The official app checks for updates once a day from its first launch. The background service checks too, so you hear of a new version while OSMates is closed and your machines run. No update window opens by itself, except for an urgent fix.

| Where | What you see |
|---|---|
| Library and welcome window | An Update button in the toolbar |
| OSMates menu | "1 update" next to Check for Updates |
| Updates settings | The new version, with an Update button |
| Notifications | "Update available", once per version, while OSMates isn't the active app |
| Dock | A badge on OSMates until you switch to it |
| Terminal | A line in `osmates status` |

If OSMates isn't open, it opens in the background to show the notification. The notification and the badge follow your settings for OSMates under Notifications in System Settings. AI agents connected to OSMates hear of the new version when their session starts.

## Install an update

1. Click **Update** in the library's toolbar, or choose **OSMates > Check for Updates**.
2. Read the release notes, then click **Install Update**.
3. Once the update downloads, click **Install and Relaunch**. OSMates relaunches as the new version, and running machines keep running.

Click **Skip This Version** to hide that version until a newer one comes out.

Only the official app checks for updates. It asks downloads.osmates.com, which sends the check on to GitHub, where every release is. A [build from source](/docs/build-from-source) never checks.

A Mac with Pro gets only the releases its year of updates covers. With Pro bought before OSMates 1.0, that's every beta until 1.0, then a year. See [Pro's year of updates](/docs/editions#pros-year-of-updates).

## Change automatic updates

Choose **OSMates > Settings**, then click **Updates** in the sidebar.

| Switch | Default | When on |
|---|---|---|
| Check for updates automatically | On | OSMates checks once a day and shows a new version as above |
| Download and install updates automatically | Off | OSMates downloads an update and installs it when you quit |

With automatic checks off, nothing says a new version is out until you check yourself. To check now, click **Check Now**. Last checked shows when the last check ran.

## Choose beta versions

Betas come before a release, to try what it changes. Include beta versions is on in a beta of OSMates and off in a release, until you change it.

1. Choose **OSMates > Settings**, then click **Updates** in the sidebar.
2. Turn **Include beta versions** on or off.

With it off, a beta gets no update until a newer release comes out.

## Finish an update with machines running

Open the new version to finish the update. With no machine or job running, it finishes on its own. Otherwise, Finish Updating OSMates lists what still runs:

1. Under **What Happens**, choose **Suspend**, **Shut Down**, or **Wait** for each machine.
2. Choose **Wait** or **Cancel** for each job.
3. Click **Finish Update**.

Suspend is the default when a machine supports it and there's room to save its memory. Click **Later** to finish another time from **Finish Updating** in the library's toolbar or from the [menu bar](/docs/app#use-the-menu-bar).

Suspended and shut-down machines start again after the update, with their windows restored. Until the update finishes, `osmates` commands exit with code 75 and say what still runs.

## Finish an update from Terminal

Requires [OSMates Pro](/docs/editions#what-pro-adds).

On a Mac nobody sits at, run this in the logged-in user's session:

```sh
/Applications/OSMates.app/Contents/MacOS/OSMates --finish-update
```

The command applies the default choice to each machine and job. To pick one, add `--choose <id>=<choice>` with `suspend`, `shutDown`, `wait`, or `cancel`. `osmates status` lists each ID and the choices it offers.

The command exits with 0 once every machine is back, and 1 when the update fails. A choice that a machine or job doesn't offer gives 64.

Over ssh, start the app in the user's session, then check the result:

```sh
open -n -W -a OSMates --args --finish-update
osmates status
```

`open` doesn't pass on the app's exit code, so `osmates status` is the check.

## If an update breaks a machine

[Revert the machine to its snapshot from before the update](/docs/snapshots#go-back-to-an-earlier-version).

To return to the version you had, follow the steps below.

## Go back to an earlier version

Before you start, read the Changed section of your version in the [Changelog](https://osmates.com/changelog). It says whether older versions can open the machines this one has started.

1. Choose **OSMates > Settings**, then click **Updates** in the sidebar. Turn off **Download and install updates automatically**, or the new version comes straight back.
2. Download `OSMates-<version>.dmg` of the version you want from [the releases on GitHub](https://github.com/osmates/osmates/releases).
3. Replace OSMates in Applications and open it. If machines are running, [finish the update](#finish-an-update-with-machines-running) first.
4. Revert each machine to `Before OSMates <newer version>`, then start it. Do this after replacing the app: in the other order, the machine starts on the newer version again.
5. When OSMates offers the newer version, click **Skip This Version**.
