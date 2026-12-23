---
title: "Connect another MCP client"
description: "Add OSMates by hand to an MCP client that Agents settings doesn't list."
---

Add OSMates by hand to an MCP client that Agents settings doesn't list.

## Add the server to the client

In the client's MCP settings, add this server to `mcpServers`, then restart the client:

```json
{
  "mcpServers": {
    "osmates": {
      "command": "/Applications/OSMates.app/Contents/Helpers/osmates",
      "args": ["mcp"]
    }
  }
}
```

If OSMates isn't in Applications, change `/Applications` to the folder it's in.

The client gets the Full profile's tools. For fewer, add a [profile](/docs/agents#pick-a-profile) to `args`, such as `["mcp", "--profile", "read-only"]`. You answer on this Mac before the client uses a machine, as with any agent.

## Add another Mac's machines

[Pair your Macs](/docs/remote#pair-your-macs) first. Then add a second server beside `osmates` for the other Mac, here named `studio`:

```json
"osmates-studio": {
  "command": "/Applications/OSMates.app/Contents/Helpers/osmates",
  "args": ["mcp", "--mac", "studio"]
}
```

## If the client's settings look different

Some clients name the object `servers` or `mcp_servers`, or need `"type": "stdio"` in each server. Keep the same command and arguments in the client's own format.

A client that can't start a command on your Mac connects over HTTP instead. See [Serve MCP over HTTP](/docs/mcp-http).
