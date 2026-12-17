# Connect an agent

Register OSMates with an AI agent so it can run programs and use a machine's desktop.

## Register OSMates with your agent

The welcome window's Connect Your AI Agents page lists the clients found on this Mac. Connect there opens the sheet that steps 3 to 6 describe. To connect a client later:

1. Choose **OSMates > Settings**, then click **Agents** in the sidebar.
2. Under **On This Mac**, click **Connect** next to your client. The sheet says what connecting does to the client's settings.
3. Choose the agent's tools under **Tools**. See [Pick a profile](#pick-a-profile).
4. To check the exact change, open the disclosure under the tools. It lists the lines added and removed in each settings file, or the commands OSMates runs.
5. Click **Connect**.
6. Restart the client, or start a new session, as the sheet says.

![Settings with Agents selected in the sidebar, showing Claude Code and Codex connected and Cursor not connected](../images/agents-settings.png)

OSMates looks for clients on this Mac. It knows these clients: Claude Code, Claude Desktop, Codex, Gemini CLI, Antigravity, Grok Build, Cursor, VS Code, Devin, Cline, Zed, OpenCode, Xcode and Hermes Agent.

To change a connection's tools, click **Change**, choose them, then click **Save**. To remove a connection, Control-click the client, choose **Disconnect**, then click **Disconnect** in the sheet. Each file is copied to `<file>.osmates-backup` before it changes.

To do the same in Terminal, with `--dry-run` to preview a change:

```sh
osmates mcp clients
osmates mcp install codex --profile read-only --dry-run
osmates mcp install claude-code
osmates mcp uninstall claude-code
```

## Pick a profile

A profile sets which tools the agent can call. The default is Full. Choose it under **Tools**, or with `--profile` in Terminal.

| App choice | Command-line value | Tools |
|---|---|---|
| Read Only | `read-only` | Look at machines and read their files |
| Operator | `operator` | Use existing machines |
| Full | `full` | Also create, clone, and delete machines |

A tool outside the profile is refused, even with your permission. The [MCP reference](https://osmates.com/docs/mcp) lists each tool's profiles. An [access limit](agent-access.md#limit-every-session-of-an-agent) caps a program in every session.

## Get the skill in Claude Code

Claude Code 2.1.331 and later load OSMates' skill from the server as `/osmates:osmates`, in interactive sessions only. It changes with each OSMates update. For `claude -p` and the Agent SDK, [install the plugin](agent-cli.md#set-up-claude-code).

## Drive another Mac's machines

[Pair your Macs](remote.md#pair-your-macs) first. Then register the other Mac, here named `studio`:

```sh
osmates mcp install claude-code --mac studio
osmates mcp install codex --mac studio --profile operator
```

The agent gets an `osmates-studio` server beside the local `osmates` one. The other Mac applies its own permissions, and its questions also appear here.

If two Macs share a server name, pass an identifier from `osmates remote devices`, such as `--mac mac-3fa29c01b2d4`.

Agents can't open files on the other Mac, so create or import machines there. If the connection drops, the other Mac holds the session for 2 minutes. To remove the server, run `osmates mcp uninstall claude-code --mac studio`.

## Choose another way to connect

- For a client on another computer, [serve MCP over HTTP](mcp-http.md).
- For an agent that runs shell commands, [use `osmates agent`](agent-cli.md).
- To chat in an OSMates window, [start your agent there](agent-window.md).
- For Hermes Agent's terminal backend, [run its tasks in clones](hermes.md).

[How agents see and use a machine](agent-tools.md) covers screenshots and accessibility tools.

## If OSMates can't find your client

Agents settings lists only the clients OSMates knows. For any other MCP client, [add the server by hand](other-clients.md). A known client that isn't installed shows under Not Found, and one with unreadable settings under Settings Can't Be Read.

OSMates registers Claude Code through its `claude` command, without a backup file. It looks for `claude` on your PATH, then in `~/.local/bin`, `/opt/homebrew/bin`, and `/usr/local/bin`. If `claude` is elsewhere, or you moved settings with `CLAUDE_CONFIG_DIR` or `CODEX_HOME`, copy the command from the sheet and run it in Terminal.

Hermes Agent uses the profile that `hermes profile use` selected. To connect another Hermes profile, replace `<name>` with its name:

```sh
HERMES_HOME=~/.hermes/profiles/<name> osmates mcp install hermes
```
