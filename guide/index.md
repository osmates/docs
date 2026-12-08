# OSMates documentation

OSMates runs Linux, Windows, macOS, and FreeBSD machines on your Mac, for you and for AI agents.

## Start in the app

1. Check the [requirements](requirements.md).
2. [Install OSMates](install.md).
3. [Set up OSMates](welcome.md) in its welcome window, which creates your first machine.
4. [Find your way around](app.md).

For each machine after that, see [Create a machine](create-machine.md).

## Start from Terminal

[Add the command line](install.md#add-the-command-line), then see [Use the command line](cli.md). The [command reference](https://osmates.com/docs/cli) lists every command and option.

## Start with an AI agent

[Connect an agent](agents.md) to OSMates, then [control what it can do](agent-access.md). The [MCP tools reference](https://osmates.com/docs/mcp) lists what an agent can call.

## Build and contribute

OSMates is open source under the MIT License, at [osmates/osmates](https://github.com/osmates/osmates). [Build it from source](build-from-source.md), read [how it's built](architecture.md), or [contribute](contribute.md).

## Words in this guide

A machine is a virtual computer on your Mac, and commands call it `vm`. The guest is the system inside it.

The guest agent is a program in the guest. It runs commands and copies files for OSMates, without a network connection or an SSH key.

An engine runs each machine: the OSMates engine or Apple Virtualization. [What each system supports](engines.md) says which one a system uses.

## Get help

To open this guide from the app, choose **Help > OSMates Help**. In the same menu, Why OSMates, Ask a Question, Known Issues, and Report a Problem open the first four links below.

- [Why OSMates](why-osmates.md)
- [Ask a question in Q&A](https://github.com/osmates/osmates/discussions/categories/q-a)
- [Fix a known problem](known-issues.md)
- [Report a problem](report-a-problem.md)
- [Collect diagnostics](diagnostics.md)
- [What isn't supported yet](not-yet.md)
- [Questions](faq.md)

## Reference

- [Commands](https://osmates.com/docs/cli)
- [MCP tools](https://osmates.com/docs/mcp)
- [Changelog](https://osmates.com/changelog)
