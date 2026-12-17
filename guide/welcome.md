# Set up OSMates

The Welcome to OSMates window appears the first time you open OSMates, with one choice on each page, and creates your first machine.

## Choose what OSMates is for

On the first page, choose what you want to use OSMates for. Your answer picks the first machine, and whether the agents page appears. Both is selected when an AI agent app is on this Mac, and A desktop for me otherwise.

| Choice | First machine |
|---|---|
| A desktop for me | Linux, Windows 11, or macOS, in a window on your Mac |
| Machines for my AI agents | Debian 13 for Agents, a small Linux machine that agents copy for each task |
| Both | A desktop, and Debian 13 for Agents |

Select one, then click **Continue**.

## Turn on the background service

On Run Machines in the Background, click **Continue**. OSMates runs no machine without its background service, so this page has no skip. If you see **Open Login Items Settings**, follow [Start the background service](install.md#start-the-background-service).

## Create your first machine

The download starts on this page, and you answer the pages after it meanwhile. A line at the bottom of each page shows how far it got.

1. Under **System**, select **Linux**, **Windows 11**, or **macOS**, then choose as the table below says.
2. If the page has **Password**, enter the password there and in **Verify**. You use it to sign in and to unlock the screen.
3. With Both, leave **Also set up Debian 13 for Agents** checked.
4. Click **Create Machine**, or **Create Machines** for two.

| System | Choice |
|---|---|
| Linux | A desktop from **Desktop**. **Ubuntu 26.04 LTS with GNOME** is selected, and **Debian 13 with Xfce** is the smallest download. [Choose a desktop](linux-desktop.md#choose-a-desktop) compares them. |
| Windows 11 | Click **Choose ISO** and select [Microsoft's ISO for Arm](requirements.md#get-an-installation-file), or drag the ISO to the page. |
| macOS | Apple's newest version for your Mac. Until your Mac has macOS 27, you [finish Setup Assistant yourself](macos.md#set-up-macos-yourself). On macOS 26.4 or 26.5, a macOS 27 machine can't be created: update your Mac, or click **Other Systems** for an IPSW of macOS 26. |

For Machines for my AI agents, the page has nothing to enter. Click **Create Machine**.

To change the CPUs, memory, disk, or another setting, click **Customize**, then click **Done**. The sheet also has the account's user name and Start when ready. When a setting there keeps Create Machine dimmed, the page says why.

To choose another system, click **Other Systems**. [New Machine](create-machine.md) opens, and what it creates becomes your first machine. To go on without one, click **Create Later**.

## Sign in, choose reports, and connect agents

These pages appear only when the table says. Each answer can be changed later in Settings.

| Page | Appears when | Answer |
|---|---|---|
| Sign In for OSMates Pro | In the official app, while this Mac isn't signed in | If you bought Pro, click **Sign In** and [sign in](account.md#sign-in). Otherwise, click **Sign In Later**. |
| Help Improve OSMates | In the official app, unless your organization turned reports off | Check **Send crash reports**, **Send usage statistics**, or neither, then click **Continue**. |
| Connect Your AI Agents | An agent app is on this Mac and none is connected, or your answer included agents | Click **Connect** next to an agent, as in [Connect an agent](agents.md), then **Continue**. Or click **Set Up Later**. |

Both reports stay off unless you check them, and [Collect diagnostics](diagnostics.md#send-crash-reports-and-usage-statistics) says what each holds. OSMates [checks for updates](update.md#see-when-an-update-is-out) from its first launch, and an Update button shows in the window's title bar when a newer version is out.

After your first Connect, if you see a macOS alert about notifications from OSMates, click **Allow**. Agents' questions then reach you while you're in another app.

## Finish the welcome window

The last page says whether your first machine is creating, ready, or stopped. Click **Done**, and the library opens with the machine selected. A desktop starts once it's made, with its window open, even if you quit OSMates first.

With an agent connected, the page has a prompt to try in a new session of that agent. If an agent asks to use a machine meanwhile, click **Answer**.

If the creation stopped, click **Try Again** to resume it, or **Choose Another System** to delete it and choose again. [If creating a machine stops](create-machine.md#if-creating-a-machine-stops) covers the rest.

Closing the window finishes it too, and creating goes on. If you quit OSMates first, the welcome window opens again at the next launch.

## Open the welcome window again

Choose **Help > Welcome to OSMates**. Every page appears, each with what's set now, and a page you leave as it is changes nothing. In an empty library, click **Get Started** to create a machine from the welcome window.

After an update from OSMates 0.2.0 or earlier, the welcome window opens once, with only the pages left to do.
