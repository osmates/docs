---
title: "Choose an edition"
description: "Every edition is for any use, at work too. Free needs no account. Pro and Team add features, and need one."
---

Every edition is for any use, at work too. Free needs no account. Pro and Team add features, and need one.

## The editions

| Edition | Who it's for | Price |
|---|---|---|
| Free | Anyone, for any use, at an organization of any size | Free |
| Pro | One person, on up to 3 Macs | Paid once, with a year of updates |
| Team | An organization, with Pro for each named seat on up to 3 Macs | Paid a year for each seat |

Prices are at https://osmates.com/pricing. Pro is on sale now, and Team comes with OSMates 1.0.

These are the official app's editions. A [build from source](/docs/build-from-source#limits) has no account, and runs as Free from 1.0.

## What Free includes

- Any number of machines at once. Apple allows [two macOS machines](/docs/macos#run-two-macos-machines-at-once).
- Every system, with snapshots, clones, shared folders, networks, and [remote connections](/docs/remote).
- Agents over the command line and MCP, and [agent sandboxes](/docs/agent-sandbox).
- [Making templates](/docs/templates), the [template for Xcode](/docs/macos-xcode), and machines from a template.
- [CI runners](/docs/ci-runners) for GitHub Actions and GitLab.
- [Start at Login](/docs/power#keep-a-machine-running-while-youre-away), which also starts machines again after a power failure, and Keep This Mac Awake While It Runs.
- A [recovery key](/docs/recovery-key) for the sealed TPM of your Windows machines.
- [Organization policy](/docs/organization-policy) from your MDM.

## What Pro adds

- [Granting credentials](/docs/credentials#grant-a-credential-to-a-machine) to machines, which hold only a placeholder. Adding a credential is in Free.
- [Recording export](/docs/agent-history#export-a-recording) and [agent trajectories](/docs/trajectories).
- A [test matrix](/docs/matrix).
- [Pushing templates](/docs/registries) to a registry. Pulling one is in Free.
- [Moving machines between Macs](/docs/roaming) through your own S3 bucket. Without Pro, a Mac still sends checkpoints, parks machines, and stops roaming.
- Restart When Not Responding.
- [Updates finished from Terminal](/docs/update), with nobody at the Mac.

## What Team adds

- Everything in Pro, for each named seat.
- [Audit export](/docs/audit-export) to your log collector.
- [Your team's images](/docs/registries#make-a-machine-from-your-teams-image) in New Machine.
- [Your team's Macs](/docs/team-macs) and their machines on the web, from a report each approved Mac sends once a day.

## See your edition

Choose **OSMates > Settings**, then click **Account** in the sidebar. Signed in, the pane leads with your account and its edition. Signed out, it shows the edition this Mac runs and why. Below, What Pro and Team Add lists what each edition adds.

To see the same in Terminal:

```sh
osmates account
```

To use your plan on this Mac, [sign in to your account](/docs/account).

## If a setting needs Pro

A setting that needs Pro is dimmed while it's off, with "Requires OSMates Pro." under it. Click **See Plans** to compare editions.

A setting you turned on earlier stays on, and you can still turn it off. Running machines never stop because of your edition.

## Pro's year of updates

Pro comes with a year of updates. If you buy before OSMates 1.0, your year starts on the day 1.0 comes out. From 1.0, it starts on the day you buy. A release runs as Pro or Free by the date it came out:

| Release dated | Runs as |
|---|---|
| Before OSMates 1.0 | Pro, for good |
| Up to the end of your first year, older releases included | Pro, for good |
| Within a later year you paid for | Pro, for good |
| After your last year ends | Free |
| Between a year's end and a renewal paid after it | Free, and renewing again doesn't change that |

OSMates doesn't install a release that would run as Free. To install it anyway, choose **OSMates > Settings**, click **Updates** in the sidebar, then click **Install Anyway**.

To renew, choose **OSMates > Settings**, click **Account** in the sidebar, then click **Manage** beside your account. Renew before your year ends, and the next year starts where it ends. Renew later, and it starts on the day you pay. Renewals open once 1.0 is out.

Team has no year of updates. A seat covers every release while you hold it.
