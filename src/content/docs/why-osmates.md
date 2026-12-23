---
title: "Why OSMates"
description: "What OSMates is built on, what's free, and where AI agents can act, with a link to check each fact."
---

What OSMates is built on, what's free, and where AI agents can act, with a link to check each fact.

## Open source and free for any use

The app's code is at [osmates/osmates](https://github.com/osmates/osmates) under the MIT License, Pro's features included. Only the account sign-in comes from a private package, which the official app adds.

Free is for anyone, at work too, in an organization of any size and on as many Macs as you like. It needs no account, and has no limit on how many machines run at once beyond Apple's two macOS machines. [Choose an edition](/docs/editions) lists what Pro and Team add.

## Public Apple APIs only

Windows runs on [the OSMates engine](/docs/concepts), and like the rest of OSMates' own code, the engine calls only public, documented Apple APIs. OSMates never turns off or works around System Integrity Protection, Gatekeeper, or privacy permissions, as [ADR-0002](https://github.com/osmates/osmates/blob/main/docs/adr/0002-public-apis-only.md) requires.

One library is the exception. DXMT, which draws Direct3D 11 and 12 for Windows on your Mac's GPU, calls a few Metal functions that aren't in Apple's SDK. [ADR-0087](https://github.com/osmates/osmates/blob/main/docs/adr/0087-open-source-notices-and-sbom.md) names each one.

## Window controls on three systems

In Windows, macOS, and a Linux desktop, an AI agent reads each window's controls with [`screen_elements`](/docs/mcp/screen_elements). The tool reads them through each system's accessibility interface: UI Automation, the macOS accessibility API, or AT-SPI. With [`element_action`](/docs/mcp/element_action), the agent presses a button or fills in a field through the same interface, without a click or a key press. See [How agents see and use a machine](/docs/agent-tools#window-controls).

## Agents work inside machines

None of the [MCP tools](/docs/mcp) runs a program on your Mac: [`vm_exec`](/docs/mcp/vm_exec) and [`vm_run`](/docs/mcp/vm_run) run it in a machine. You allow each agent before it first uses a machine. You also answer every copy between your Mac and a machine, unless you allowed that folder. See [Control what an agent can do](/docs/agent-access).

[`vm_sign_in`](/docs/mcp/vm_sign_in) types a password from your Keychain that never appears in a result. With Pro, you [grant a credential](/docs/credentials#grant-a-credential-to-a-machine) to a machine, which holds only a placeholder while the value stays in your Keychain. No MCP tool adds, grants, or reads a credential.

The agent's own app runs on your Mac with whatever access that app gives it. To keep it off your Mac too, [run it in a machine](/docs/code).

## Remote access with no OSMates server

A Mac you paired, or a phone or browser in your Tailscale tailnet, connects to your Mac over your network or a VPN you run. No connection goes through a server OSMates runs, and none needs an OSMates account, as [ADR-0151](https://github.com/osmates/osmates/blob/main/docs/adr/0151-mac-pairing-and-remote-machine-control.md) records. See [Use another Mac's machines](/docs/remote) and [Use your machines from a phone or browser](/docs/tailnet).

## Ask a question

Ask in [Q&A](https://github.com/osmates/osmates/discussions/categories/q-a) on GitHub Discussions, where anyone can read and answer. Search it first, since someone may have asked already. In the app, choose **Help > Ask a Question**. For a bug, see [Report a problem](/docs/report-a-problem).
