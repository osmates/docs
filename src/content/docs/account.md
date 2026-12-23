---
title: "Sign in to your account"
description: "Sign in to use your Pro or Team plan on this Mac."
---

Sign in to use your Pro or Team plan on this Mac.

Your plan is on your TablePro Account, at account.tablepro.app, the account TablePro uses too. A build from source can't sign in.

![Settings with Account selected in the sidebar, showing a Pro Mac's signed-in address, this Mac as 2 of 3, and Pro's updates through November 2027](../../assets/account-settings.png)

## Sign in

After you buy Pro, sign in with the account you bought it on. The welcome window's Sign In for OSMates Pro page signs in the same way. To sign in later:

1. Choose **OSMates > Settings**, then click **Account** in the sidebar.
2. Click **Sign In**.
3. Sign in on the page that opens. The pane then leads with your account's email address and your edition.

To open your account's page in the browser, click **Manage** beside the address.

With Pro bought before OSMates 1.0, Pro updates reads "A year from OSMates 1.0" until 1.0 comes out. That's when your [year of updates](/docs/editions#pros-year-of-updates) starts.

To sign in from Terminal:

```sh
osmates account sign-in
```

Over SSH, or with `--device`, it prints a page and a code to enter on any device within 10 minutes.

Over SSH, the login keychain must be unlocked. If nobody is logged in at the Mac, log in there once, or [activate it without internet](#activate-a-mac-without-internet).

## Free a place for another Mac

Pro runs on 3 Macs for each person, and Team on 3 Macs for each seat. Two users of one Mac on the same account share a place. When all 3 are taken, another Mac runs Free.

1. Choose **OSMates > Settings**, then click **Account** in the sidebar. The Macs row says how many places are in use.
2. Click **Macs**.
3. Click **Remove** next to the Mac you no longer use, then click **Remove** again.

The removed Mac runs Free after its next check of your account.

In Terminal, replace `<mac>` with a name from the list:

```sh
osmates account macs
osmates account remove-mac <mac>
```

## Activate a Mac without internet

1. Choose **OSMates > Settings**, then click **Account** in the sidebar.
2. Click **Activate Without Internet**.
3. Click **Copy** next to the machine ID.
4. On a device with internet, sign in at account.tablepro.app.
5. Choose **Devices > Create offline file**, paste the ID, and download the file.
6. Bring the file to the Mac, click **Import Activation File**, and choose it.

A Pro file lasts up to a year, and a Team file up to 30 days. Until it ends, the Mac holds one of your 3 places. The machine ID comes from the Mac's hardware UUID, which never leaves the Mac.

In Terminal, `osmates account machine-id` prints the ID and `osmates account import <file>` imports the file.

## Sign out

1. Choose **OSMates > Settings**, then click **Account** in the sidebar.
2. Click **Sign Out**.
3. To free this Mac's place too, turn on **Also remove this Mac from the account**.
4. Click **Sign Out**. Return doesn't sign out.

This Mac runs Free until you sign in again, unless an activation file holds its plan. While a file holds it, the switch in step 3 is dimmed.

In Terminal:

```sh
osmates account sign-out --remove-this-mac
```

## If the Mac is offline

A signed-in Mac checks your account once a day. Offline, it keeps its plan for at most 14 days after the last check. Account settings give the day, below Last confirmed.

To check now, choose **OSMates > Settings**, click **Account** in the sidebar, then click **Check Now**. In Terminal, run `osmates account refresh`.

## What a signed-in Mac sends

| When | What it sends |
|---|---|
| When you sign in | What you type on the page, this Mac's name, and the app and macOS versions |
| After sign-in, and when one of them changes | The machine ID, this Mac's name, and the app and macOS versions |
| Once a day | Its sign-in tokens with a signed proof, the ID your account gave this Mac, and the app and macOS versions |
| Once a day, once your team approved this Mac | A [report of this Mac and its machines](/docs/team-macs#what-a-report-holds) to the team your organization names |

The proof is signed with a key this Mac made at sign-in, whose private half never leaves the Mac.

Each request carries your IP address, as any connection does. Apart from a team's report, nothing about your machines or how you use OSMates goes to your account. An activation file needs no network.

To see the report when your organization names a team:

1. Choose **OSMates > Settings**, then click **Account** in the sidebar. The pane names the team, with the day of the last report or that the Mac waits for approval.
2. Click **Show Report**. It shows the report exactly as it goes.

Signing out stops the reports.

To see the same report in Terminal:

```sh
osmates account report
```
