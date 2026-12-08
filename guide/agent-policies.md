# Allow OSMates in your organization's agent policies

Keep the `osmates` MCP server running in Claude Code and Codex on Macs where your organization limits MCP servers.

When a person [connects an AI agent](agents.md), OSMates adds a local MCP server named `osmates` to it. The server is the `osmates` command inside the app, `/Applications/OSMates.app/Contents/Helpers/osmates` when OSMates is in Applications. Its arguments are `mcp`, then `--profile` with the [profile](agents.md#pick-a-profile) unless it's Full. To see the entry on a Mac, run `osmates mcp install claude-code --dry-run` there.

## Allow OSMates in Claude Code

Claude Code 2.1.335 and later stop local MCP servers when your organization turns off **Allow local MCP servers**. Only the servers your allowlist names keep running. An `allowedMcpServers` list in Claude Code's [managed settings](https://code.claude.com/docs/en/managed-mcp) does the same in any version.

Add OSMates to `allowedMcpServers` in your managed settings. A local server matches only an entry with its exact command and arguments, so add one for each profile your people use:

```json
{
  "allowedMcpServers": [
    { "serverCommand": ["/Applications/OSMates.app/Contents/Helpers/osmates", "mcp"] },
    { "serverCommand": ["/Applications/OSMates.app/Contents/Helpers/osmates", "mcp", "--profile", "read-only"] }
  ]
}
```

An entry of `{ "serverName": "osmates" }` counts only while the list has no `serverCommand` entry, and any server can take that name.

## Allow OSMates in Codex

OSMates registers with Codex in `~/.codex/config.toml`, which `codex exec` reads in every folder. A server in a project's `.codex/config.toml` is different: `codex exec` 0.169 and later skip it until the project is trusted. If your team keeps `osmates` there, run `codex exec --trust` with a prompt once in the project. Codex saves the decision.

If your organization's `requirements.toml` lists MCP servers, Codex runs only the ones whose name and command match an entry. Add `osmates`:

```toml
[mcp_servers.osmates]
identity = { command = "/Applications/OSMates.app/Contents/Helpers/osmates" }
```

## Limits

- Each entry names the app's path. A Mac with OSMates outside Applications needs entries with its own path.
- Codex's entry matches the command without its arguments, so one entry covers every profile.
- A server for [another Mac](agents.md#drive-another-macs-machines) is named `osmates-<mac>` and runs `osmates mcp --mac <mac>`. It needs entries of its own in both agents.

## If an agent doesn't list OSMates

| What you see | What to do |
|---|---|
| `claude mcp list` says "Your organization blocks MCP servers that run on this computer unless your admin allows them." | Add OSMates to `allowedMcpServers` |
| `osmates` is missing from `claude mcp list` | Compare your entries with the command `osmates mcp install claude-code --dry-run` shows. Every argument counts |
| `codex exec` warns that untrusted project-local configuration is disabled | Trust the project, or register OSMates for each person with `osmates mcp install codex` |
| Codex leaves out `osmates` while `requirements.toml` lists servers | Add the `[mcp_servers.osmates]` entry |
