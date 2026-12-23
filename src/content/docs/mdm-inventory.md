---
title: "List machines in your MDM inventory"
description: "Add each Mac's machines to your MDM's inventory with a script that runs osmates vm list --json."
---

Add each Mac's machines to your MDM's inventory with a script that runs `osmates vm list --json`.

Your MDM runs the script and keeps what it prints, in every edition. Nothing goes to OSMates' servers.

## Add the inventory script

1. In your MDM, add a script that runs as root at each inventory update, and paste the script below.
2. Store what it prints in a custom inventory field.
3. Assign the script to the Macs that use OSMates.

Each person's machines are their own, so the script reads those of the person logged in at the screen. `launchctl asuser` runs the command in that person's login session, where the background service answers, and `sudo -u` runs it as them.

```sh
#!/bin/zsh
osmates=/Applications/OSMates.app/Contents/Helpers/osmates
user=$(/usr/bin/stat -f %Su /dev/console)
if [[ ! -x $osmates ]]; then echo "OSMates isn't installed"; exit 0; fi
if [[ $user == root || $user == loginwindow ]]; then echo "Nobody is logged in"; exit 0; fi
uid=$(/usr/bin/id -u "$user")
if ! json=$(/bin/launchctl asuser "$uid" /usr/bin/sudo -H -u "$user" "$osmates" vm list --json 2>/dev/null); then
  echo "OSMates didn't answer for $user"
  exit 0
fi
/usr/bin/jq -r '
  if (.machines | length) == 0 then "No machines" else
    .machines[] | select(.configuration) | .configuration as $c
    | "\($c.name): \($c.operatingSystem) \($c.macOS.version // $c.source.build // $c.source.image // "unknown"), \(.status.state)"
  end' <<< "$json"
```

It prints a line for each machine, such as `dev: linux ubuntu-26.04, stopped`.

## Fields to collect

`osmates vm list --json` prints a `machines` list. Each machine has a `status`, and a library machine also has a `configuration`. Change the script's last line to collect any of these:

| Field | What it holds |
|---|---|
| `status.name` | The machine's name |
| `status.state` | `running`, `stopped`, `suspended`, `paused`, `starting`, `stopping`, `failed`, or `offline` |
| `configuration.operatingSystem` | `linux`, `macOS`, `windows`, or `freeBSD` |
| `configuration.source.image` | What it was made from, as `osmates vm images` lists it, such as `ubuntu-26.04` |
| `configuration.macOS.version` | A macOS machine's version, as its guest agent last reported it |
| `configuration.source.build` | The build of the macOS restore image or the Windows installation |
| `configuration.pulledFrom` | A pulled template's `reference` and `digest`, and the key ID in `signedBy` |
| `configuration.egress.mode` | `open`, `allowlist`, or `blocked` |
| `configuration.shares` | The shared folders, empty when there are none |
| `configuration.clipboard` | `off`, `to-guest`, `to-mac`, or `both` |
| `configuration.preset` | `agent-sandbox` for an agent sandbox |
| `configuration.cpuCount`, `memorySize`, `diskSize` | Processors, and memory and disk size in bytes |
| `configuration.templateSince` | When it became a template |
| `configuration.isEphemeral` | `true` for a temporary machine, deleted when it stops |

The [schema](https://osmates.com/schemas/0/cli/vm/list.json) lists every field.

## Limits

- The script reads the machines of the person at the screen. Another account's machines on the same Mac don't show.
- With nobody logged in, it reads nothing.
- Names, folders, and egress rules are what the person set. Collect only what your organization needs.

## If the script prints "OSMates didn't answer"

The person hasn't opened OSMates since it was installed, or its background service is off. Ask them to open OSMates and [start the background service](/docs/install#start-the-background-service).

To keep the background service on, add a Managed Login Items payload to your MDM profile, with a rule for the team identifier `D7HJ5TFYCU`. People can't turn off the login items it matches.
