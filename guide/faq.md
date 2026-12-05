# Questions

Short answers to what people ask before they buy or install OSMates, each with the page that has the details.

## Does it run on Linux or on an Intel Mac?

No. OSMates needs macOS 26.4 or later on a Mac with Apple silicon, as [Requirements](requirements.md) lists.

## Can I run x64 systems?

No, every machine runs an Arm64 system. Windows 11 for Arm runs x64 programs itself, and Linux runs x86_64 programs with [Rosetta](linux-use.md#run-x86_64-programs-with-rosetta).

## Which engine runs each system?

The OSMates engine runs Windows, FreeBSD, Linux desktops, and Linux from an ISO. Apple Virtualization runs macOS and Linux servers. A Linux desktop, Linux from an ISO, or a server from the library can run on the other engine when you choose it at creation. See [What each system supports](engines.md).

## Does Windows get 3D?

Yes, but [drawn in software](windows-use.md#use-3d-graphics), without your Mac's GPU.

## Do I need a Windows license?

Yes, [one for each machine](windows.md#activate-windows), clones included.

## How many machines can run at once?

Two in Free, and any number in [Pro and Team](editions.md). Apple allows only [two macOS machines](macos.md#run-two-macos-machines-at-once) at once.

## Which plan do I need for work?

Pro for one person, or Team for an organization. [Choose an edition](editions.md#who-needs-which) lists who Free covers.

## Does Free need an account?

No. You [sign in](account.md) only to use Pro or Team, and a Mac that isn't signed in sends nothing to an account.

## How many Macs can use my plan?

Three for each person with Pro, and three for each Team seat. To move to another Mac, [free a place](account.md#free-a-place-for-another-mac).

## Can I use Pro on a Mac without internet?

Yes, with an [activation file](account.md#activate-a-mac-without-internet) made for that Mac.

## What happens after Pro's year of updates?

Releases dated within your year keep Pro for good. A later one runs as Free unless you [renewed](editions.md#after-pros-year-of-updates) before it came out.

## Can I build OSMates from source?

Yes, under the MIT License. A build from source can't sign in, so it [runs Free from 1.0](beta.md#editions-during-the-beta). To share a rebuilt app, give it its own name and icon, as the [trademark policy](https://osmates.com/trademarks) explains.

## Can I use my machines from another device?

Yes. [Another Mac](remote.md) opens them in its own windows, and a [phone or browser in your tailnet](tailnet.md) views and drives them.

## What does OSMates collect?

Update checks send your IP address and app version to downloads.osmates.com. A [signed-in Mac](account.md#what-a-signed-in-mac-sends) checks its account once a day. Crash reports and usage statistics stay off until you [turn them on](diagnostics.md#send-crash-reports-and-usage-statistics).
