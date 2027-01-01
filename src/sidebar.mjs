const group = (label, items) => ({ label, items, collapsed: true });

export const topics = [
  {
    id: "guide",
    label: "Guide",
    link: "/",
    icon: "open-book",
    items: [
      { label: "Get started", items: ["index", "quickstart", "requirements", "install", "app", "concepts", "update", "why-osmates", "tutorial-windows"] },
      group("Create a machine", ["create-machine", "windows", "linux-desktop", "omarchy", "linux", "linux-iso", "cloud-init", "macos", "freebsd", "android", "import-machine"]),
      group("Use your machines", ["window", "displays", "keyboard", "power", "settings", "camera", "usb", "print", "files"]),
      group("Features by system", ["apps-only", "windows-graphics", "windows-maintain", "recovery-key", "linux-graphics", "linux-use", "docker", "android-use", "nested-virtualization", "guest-agent"]),
      group("Save, copy, and back up", ["snapshots", "clone", "templates", "registries", "storage", "backup"]),
      group("Network and security", ["security", "network", "ssh", "egress"]),
      group("Other Macs and phones", ["remote", "tailnet", "roaming", "roaming-store", "roaming-security", "roaming-status"]),
      group("Plans and help", ["editions", "account", "troubleshooting", "known-issues", "not-yet", "report-a-problem", "faq", "privacy"]),
      group("Teams and admin", ["organization-policy", "agent-policies", "mdm-inventory", "team-macs", "audit-export"]),
    ],
  },
  {
    id: "agents",
    label: "Agents",
    link: "/agents",
    icon: "puzzle",
    items: [
      { label: "Start", items: ["agents", "tutorial-agent-desktop", "agent-tools"] },
      { label: "Control and review", items: ["agent-access", "agent-control", "agent-history", "credentials"] },
      { label: "Run agents inside machines", items: ["code", "agent-sandbox", "hermes"] },
      { label: "Other ways to connect", items: ["agent-window", "agent-cli", "mcp-http", "cloud-clients"] },
    ],
  },
  {
    id: "automation",
    label: "Automation",
    link: "/command-line",
    icon: "seti:pipeline",
    items: [
      { label: "Start", items: ["command-line", "tutorial-test", "run"] },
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
      { label: "Look up", items: ["engines", "performance", "api", "glossary"] },
      group("Commands", ["cli", { autogenerate: { directory: "cli", collapsed: true } }]),
      group("MCP tools", [{ autogenerate: { directory: "mcp" } }]),
      { label: "Open source", items: ["build-from-source", "contribute", { label: "Changelog", link: "https://osmates.com/changelog" }] },
    ],
  },
];
