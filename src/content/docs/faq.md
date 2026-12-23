---
title: "Questions"
description: "Short answers to what people ask before they buy or install OSMates, each with the page that has the details."
---

Short answers to what people ask before they buy or install OSMates, each with the page that has the details.

## How is OSMates different from other apps?

[Why OSMates](/docs/why-osmates) lists what it's built on, what's free, and where AI agents can act, with a link to check each fact.

## Does it run on Linux or on an Intel Mac?

No. OSMates needs macOS 26.4 or later on a Mac with Apple silicon, as [Requirements](/docs/requirements) lists.

## Can I run x64 systems?

No, every machine runs an Arm64 system. Windows 11 for Arm runs x64 programs itself, and Linux runs x86_64 programs with [Rosetta](/docs/linux-use#run-x86_64-programs-with-rosetta).

## Which engine runs each system?

The OSMates engine runs Windows, FreeBSD, Linux desktops, and Linux from an ISO. Apple Virtualization runs macOS and Linux servers. A Linux desktop, Linux from an ISO, or a server from the library can run on the other engine when you choose it at creation. See [What each system supports](/docs/engines).

## Does OSMates use QEMU?

No. Machines run on the OSMates engine or on Apple Virtualization, and neither runs or includes QEMU. [Architecture and engines](/docs/concepts) explains both.

## Does Windows get 3D?

Yes. Direct3D 12, 11, 9, 8, and 7, DirectDraw, and Vulkan run on your Mac's GPU, as [3D in Windows](/docs/windows-graphics) explains. OpenGL is 1.1 in software, as [a known issue](/docs/known-issues#windows-program-needs-a-newer-opengl) says.

## Do I need a Windows license?

Yes, [one for each machine](/docs/windows#activate-windows), clones included.

## How many machines can run at once?

Any number, in every edition. Apple allows only [two macOS machines](/docs/macos#run-two-macos-machines-at-once) at once.

## Can I use Free at work?

Yes. Free is for any use, at a company of any size. [Pro and Team](/docs/editions) add features.

## Does Free need an account?

No. You [sign in](/docs/account) only to use Pro or Team, and a Mac that isn't signed in sends nothing to an account.

## How many Macs can use my plan?

Three for each person with Pro, and three for each Team seat. To move to another Mac, [free a place](/docs/account#free-a-place-for-another-mac).

## Can I use Pro on a Mac without internet?

Yes, with an [activation file](/docs/account#activate-a-mac-without-internet) made for that Mac.

## What happens after Pro's year of updates?

Releases dated within your year keep Pro for good. A later one runs as Free unless you [renewed](/docs/editions#pros-year-of-updates) before it came out.

## Is OSMates open source?

Yes, under the MIT License, at [osmates/osmates](https://github.com/osmates/osmates), Pro's features included. Only the account sign-in comes from a private package that the official app carries, so a [build from source](/docs/build-from-source) runs as Free from 1.0. To share a rebuilt app, give it its own name and icon, as the [trademark policy](https://osmates.com/trademarks) explains.

## Can I use my machines from another device?

Yes. [Another Mac](/docs/remote) opens them in its own windows, and a [phone or browser in your tailnet](/docs/tailnet) views and drives them.

## What does OSMates collect?

Update checks send your IP address and app version to downloads.osmates.com and GitHub. A [signed-in Mac](/docs/account#what-a-signed-in-mac-sends) checks its account once a day. A Mac your organization's team approved also sends the team a [daily report](/docs/team-macs#what-a-report-holds), never with a machine's name. Crash reports and usage statistics stay off until you [turn them on](/docs/diagnostics#send-crash-reports-and-usage-statistics).

## Where do I ask something that isn't here?

In [Q&A](https://github.com/osmates/osmates/discussions/categories/q-a) on GitHub Discussions. In the app, choose **Help > Ask a Question**.
