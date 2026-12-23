---
title: "See your team's Macs"
description: "See your team's Macs and the machines they run, on your TablePro Account, from a report each approved Mac sends once a day."
---

See your team's Macs and the machines they run, on your TablePro Account, from a report each approved Mac sends once a day.

Requires [OSMates Team](/docs/editions#what-team-adds). Team comes with OSMates 1.0, and the **Macs** page with it.

## Turn on reports

1. Sign in at account.tablepro.app as an admin of the team, open the team, then click **Macs**.
2. Turn on **Reports**. If you're asked, sign in again to confirm the change.
3. Click **Copy team ID**.
4. Add `OrganizationTeam` to your [organization's profile](/docs/organization-policy#set-the-keys-with-a-profile), with the team ID.

A Mac asks to report once its person signs in to OSMates with a seat in the team. Before that, it sends nothing.

## Approve a Mac

A Mac that asks shows under **Waiting for approval**, with its name and member. Approve only the Macs you know: a person with a seat can install the profile by hand.

1. On the team's **Macs** page, click **Approve** next to the Mac.
2. To approve every waiting Mac, click **Approve all**, then click **Approve all** again.

The Mac sends its first report at its next check of the account, within a day, then one a day. To send it sooner, click **Check Now** in the Mac's **Account** settings.

## Read the reports

Click a Mac under **Approved** to see its last report and any problems. To save every Mac and its machines as a spreadsheet, click **Download CSV**.

| Problem | Why |
|---|---|
| No report in 3 days | The Mac was off or offline, nobody signed in to OSMates on it, or it was signed out offline or removed from its person's account |
| Managed keys show a problem | A key in your profile has a wrong value. `osmates policy` on the Mac names it |
| The daily audit export failed or fell behind | See [Export the audit trail](/docs/audit-export) |
| The sign-in key isn't in the Secure Enclave | The Mac keeps its sign-in key in software |

## Remove a Mac

Click the Mac, click **Remove from team**, then click **Remove from team** again. Its last report is deleted. It asks again after its person next signs in, and waits for approval.

To stop every Mac at once, turn off **Reports**. Each Mac's last report is deleted.

A Mac also leaves the page, and its last report is deleted, when its person signs out, loses the seat or leaves the team, or when the team's plan no longer includes Macs. A Mac signed out while it was offline, or removed from its person's account, stays with no new report until you remove it.

## What a report holds

- The app's version, channel, and edition.
- The Mac's model, macOS version, memory, free space for machines, and whether it has a Secure Enclave.
- Each managed key in force, by name with a hash of its value, and how many show a problem.
- The day and outcome of the last daily audit export, when one is set.
- How many temporary machines there are.
- For each other machine: its system and version, what it was made from, its network access, shared folders on or off, clipboard, agent sandbox, processors, memory, and disk size.

A template pulled from a registry shows its repository, digest, and signing key only when `ImageRepositories` names the repository. A report never holds a machine's name, a path, or anything a guest wrote. The [privacy page](https://osmates.com/privacy#team-macs) says who handles reports and when they're deleted, and links a list of every field.

## Limits

- A Mac reports only while its person stays signed in and the background service runs. To keep the service on, add the [Managed Login Items payload](/docs/mdm-inventory#if-the-script-prints-osmates-didnt-answer).
- Each account on a Mac asks, and is approved, on its own.
- A report is what the Mac says about itself.
- Nothing goes from the page to a Mac: no command, script, or setting.

## If a Mac doesn't ask

On the Mac, choose **OSMates > Settings**, then click **Account** in the sidebar. The line about the team says why:

| Line | What to do |
|---|---|
| Your organization asks this Mac to report to its team after you sign in | Sign in to OSMates on the Mac |
| Your account holds no seat in the team your organization names | Give the person a seat |
| The plan of `<team>` doesn't include its Macs | Check the team's plan under **Billing** |
| `<team>` doesn't take reports from its Macs | Turn on **Reports** |
| The account service doesn't take reports from Macs yet | Update OSMates on the Mac |
| Waiting for your team's approval | Approve the Mac |

With no line about a team, the Mac's profile names none. Run `osmates policy` on the Mac to check `OrganizationTeam`.
