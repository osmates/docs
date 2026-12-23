const group = (label, items) => ({ label, items, collapsed: true });

export const topics = [
  {
    id: "guide",
    label: "Guide",
    link: "/",
    icon: "open-book",
    items: [
      { label: "Get started", items: ["index", "requirements", "install", "quickstart", "app", "concepts", "update", "uninstall", "beta", "why-osmates"] },
      group("Create a machine", ["create-machine", "windows", "linux-desktop", "linux", "linux-iso", "macos", "freebsd", "import-machine"]),
      group("Use your machines", ["window", "displays", "keyboard", "power", "settings", "rename", "camera", "security-key", "usb", "files"]),
      group("Windows and Linux features", ["apps-only", "windows-graphics", "windows-use", "windows-tpm", "recovery-key", "linux-graphics", "linux-use", "nested-virtualization", "windows-guest-agent"]),
      group("Save, copy, and back up", ["snapshots", "clone", "templates", "registries", "storage", "volumes"]),
      group("Network and security", ["isolate", "network", "ssh", "egress"]),
      group("Other Macs and phones", ["remote", "tailnet", "roaming", "roaming-store", "roaming-macs", "roaming-systems", "roaming-security", "roaming-status"]),
      group("Plans and help", ["editions", "account", "known-issues", "report-a-problem", "diagnostics", "faq"]),
      group("Teams and admin", ["organization-policy", "agent-policies", "mdm-inventory", "team-macs", "audit-export"]),
    ],
  },
  {
    id: "agents",
    label: "Agents",
    link: "/agents",
    icon: "puzzle",
    items: [
      { label: "Start", items: ["agents", "other-clients", "agent-tools"] },
      { label: "Control and review", items: ["agent-access", "agent-control", "agent-history", "credentials"] },
      { label: "Run inside machines", items: ["code", "agent-sandbox", "mcp-sandbox", "hermes"] },
      { label: "Other connections", items: ["agent-window", "agent-cli", "mcp-http", "cloud-clients"] },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    link: "/command-line",
    icon: "seti:pipeline",
    items: [
      { label: "Start", items: ["command-line"] },
      { label: "Test and CI", items: ["matrix", "macos-xcode", "ci-runners", "vagrant"] },
      { label: "Program machines", items: ["sdk", "trajectories", "shortcuts"] },
    ],
  },
  {
    id: "reference",
    label: "Reference",
    link: "/engines",
    icon: "document",
    items: [
      { label: "Look up", items: ["engines", "not-yet", "performance", "api"] },
      group("Commands", ["cli", { autogenerate: { directory: "cli", collapsed: true } }]),
      group("MCP tools", [{ autogenerate: { directory: "mcp" } }]),
      { label: "Open source", items: ["build-from-source", "contribute", { label: "Changelog", link: "https://osmates.com/changelog" }] },
    ],
  },
];
