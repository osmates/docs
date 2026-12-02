import assert from "node:assert/strict";
import { test } from "node:test";
import { page, rules, siteLinkProblem } from "./check-guide.ts";
import type { Guide, Reference } from "./check-guide.ts";

const GiB = 2 ** 30;

function reference(changes: Partial<Reference> = {}): Reference {
  return {
    cli: {
      command: {
        commandName: "osmates",
        arguments: [{ kind: "flag", names: [{ kind: "long", name: "version" }] }],
        subcommands: [
          {
            commandName: "vm",
            subcommands: [
              {
                commandName: "create",
                discussion: "Creates a machine. A macOS machine downloads Apple's newest restore image first.",
                arguments: [
                  { kind: "positional", valueName: "name" },
                  { kind: "option", names: [{ kind: "long", name: "engine" }], allValues: ["apple", "osmates"] },
                  { kind: "flag", names: [{ kind: "long", name: "start" }] },
                ],
              },
              { commandName: "list" },
            ],
          },
        ],
      },
    },
    mcp: { clients: [{ name: "Claude Code" }, { name: "Codex" }, { name: "Zed" }], tools: [{ name: "vm_exec" }, { name: "vm_list" }] },
    api: { files: [{ name: "audit-export", schema: "schemas/0/files/audit-export.json" }] },
    requirements: {
      deploymentTarget: "27.0",
      templates: [
        { title: "Debian 13", defaults: { cpuCount: 4, memorySize: 4 * GiB, diskSize: 32 * GiB }, minimums: { cpuCount: 1, memorySize: GiB / 2, diskSize: 4 * GiB } },
      ],
    },
    ...changes,
  };
}

const PAGES: Record<string, string> = {
  index: `# OSMates

Run machines on your Mac.

To create a machine and start it, run \`osmates vm create dev --engine apple --start\`:

\`\`\`sh
osmates vm list
\`\`\`

Agents call \`vm_exec\`. See https://osmates.com/docs/cli/vm/create and https://osmates.com/pricing.
`,
  requirements: `# Requirements

You need macOS 27 or later on a Mac with Apple silicon.

| System | New machine gets | At least |
|---|---|---|
| Debian 13 | 4 CPUs, 4 GiB memory, 32 GiB disk | 1 CPU, 512 MiB memory, 4 GiB disk |
`,
  agents: `# Connect an agent

Register OSMates with an AI agent.

It knows these clients: Claude Code, Codex and Zed.
`,
  "known-issues": `# Known issues

What doesn't work yet.

## If a machine doesn't start

See [the FAQ](faq.md#start).

Workaround: restart your Mac.
`,
};

function guide(changes: Record<string, string> = {}, navigation?: string[]): Guide {
  const pages = { ...PAGES, ...changes };
  return {
    pages: Object.entries(pages).map(([name, text]) => page(`guide/${name}.md`, text)),
    navigation: [{ title: "Pages", pages: navigation ?? Object.keys(pages) }],
  };
}

function edit(name: string, from: string, to: string): Record<string, string> {
  assert.ok(PAGES[name].includes(from), `${name} has ${from}`);
  return { [name]: PAGES[name].replace(from, to) };
}

const cases: Record<keyof typeof rules, { failing: () => [Guide, Reference]; finds: RegExp }> = {
  navigation: { failing: () => [guide({}, ["index", "requirements", "agents", "agents"]), reference()], finds: /lists agents more than once|leaves out known-issues/ },
  pageStart: { failing: () => [guide(edit("agents", "# Connect an agent\n\n", "# Connect an agent\n")), reference()], finds: /agents\.md:2: a blank line follows the title/ },
  rawHTML: { failing: () => [guide(edit("agents", "an AI agent.", "an AI agent.<br>")), reference()], finds: /agents\.md:3: raw HTML <br>/ },
  commands: { failing: () => [guide(edit("index", "--engine apple", "--engine qemu")), reference()], finds: /`osmates vm create` takes apple, osmates for --engine, not qemu/ },
  toolNames: { failing: () => [guide(edit("index", "`vm_exec`", "`vm_run`")), reference()], finds: /index\.md:11: vm_run is not a tool/ },
  siteLinks: { failing: () => [guide(edit("index", "/docs/cli/vm/create", "/docs/cli/vm/make")), reference()], finds: /no command \/docs\/cli\/vm\/make/ },
  agentsClients: { failing: () => [guide(edit("agents", "Codex and Zed", "Codex, and Zed")), reference()], finds: /doesn't say: It knows these clients: Claude Code, Codex and Zed\./ },
  vmCreateHelp: {
    failing: () => {
      const changed = reference();
      changed.cli.command.subcommands[0].subcommands[0].discussion = "A macOS machine downloads about 18 GB first.";
      return [guide(), changed];
    },
    finds: /gives a macOS download size/,
  },
  knownIssues: { failing: () => [guide(edit("known-issues", "Workaround: restart your Mac.", "Restart your Mac.")), reference()], finds: /known-issues\.md:5: the section has no Workaround:/ },
  requirementsTable: { failing: () => [guide(edit("requirements", "1 CPU, 512 MiB", "2 CPUs, 512 MiB")), reference()], finds: /has no row \| Debian 13 \| 4 CPUs/ },
  deploymentTarget: { failing: () => [guide(edit("requirements", "macOS 27", "macOS 26")), reference()], finds: /says macOS 26, not 27/ },
};

for (const [name, rule] of Object.entries(rules)) {
  const { failing, finds } = cases[name as keyof typeof rules];

  test(`${name} passes a page that keeps the rule`, () => {
    assert.deepEqual(rule(guide(), reference()), []);
  });

  test(`${name} finds a page that breaks the rule`, () => {
    const problems = rule(...failing());
    assert.ok(problems.some((problem) => finds.test(problem)), problems.join("\n") || "no problem found");
  });
}

test("requirements rules wait for requirements.json", () => {
  const changed = guide(edit("requirements", "macOS 27", "macOS 26"));
  assert.deepEqual(rules.requirementsTable(changed, reference({ requirements: undefined })), []);
  assert.deepEqual(rules.deploymentTarget(changed, reference({ requirements: undefined })), []);
});

test("site links resolve to the site's pages", () => {
  const links: [string, string | null][] = [
    ["https://osmates.com/", null],
    ["https://osmates.com/download", null],
    ["https://osmates.com/trademarks", null],
    ["https://osmates.com/terms#license", null],
    ["https://osmates.com/beta/files", "no page /beta/files"],
    ["https://osmates.com/nope", "no page /nope"],
    ["https://osmates.com/docs/cli", null],
    ["https://osmates.com/docs/cli/vm/create", null],
    ["https://osmates.com/docs/cli/vm/nope", "no command /docs/cli/vm/nope"],
    ["https://osmates.com/docs/mcp", null],
    ["https://osmates.com/docs/mcp/vm_exec", null],
    ["https://osmates.com/docs/mcp/vm_nope", "no tool vm_nope"],
    ["https://osmates.com/docs/mcp/vm_exec/more", "no MCP page /docs/mcp/vm_exec/more"],
    ["https://osmates.com/docs/known-issues", "link a guide by its file, such as known-issues.md"],
    ["https://osmates.com/changelog", null],
    ["https://osmates.com/changelog#1.2.0", null],
    ["https://osmates.com/changelog#latest", "no release latest"],
    ["https://osmates.com/schemas/0/", null],
    ["https://osmates.com/schemas/0/files/audit-export.json", null],
    ["https://osmates.com/schemas/0/files/nope.json", "no schema /schemas/0/files/nope.json"],
    ["https://osmates.com/reference/api.json", null],
    ["https://osmates.com/reference/managed-preferences.json", null],
    ["https://osmates.com/reference/managed-preferences.mobileconfig", null],
    ["https://osmates.com/reference/cli.json", "no reference file /reference/cli.json"],
    ["https://osmates.com/reference/", "no reference file /reference/"],
  ];
  for (const [link, problem] of links) assert.equal(siteLinkProblem(link, reference()), problem, link);
});
