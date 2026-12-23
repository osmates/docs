import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, "..");
const pages = path.join(root, "src/content/docs");
const json = (file: string) => JSON.parse(readFileSync(path.join(root, "reference", file), "utf8"));

interface Name {
  kind: "long" | "short" | "longWithSingleDash";
  name: string;
}

interface Argument {
  kind: "positional" | "option" | "flag";
  shouldDisplay: boolean;
  isOptional: boolean;
  isRepeating: boolean;
  parsingStrategy?: string;
  names?: Name[];
  valueName?: string;
  defaultValue?: string;
  allValues?: string[];
  abstract?: string;
  discussion?: string;
}

interface Command {
  commandName: string;
  shouldDisplay: boolean;
  abstract?: string;
  discussion?: string;
  defaultSubcommand?: string;
  subcommands?: Command[];
  arguments?: Argument[];
}

interface Schema {
  $ref?: string;
  $defs?: Record<string, Schema>;
  type?: string | string[];
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  items?: Schema;
  enum?: unknown[];
  const?: unknown;
  default?: unknown;
  anyOf?: Schema[];
  oneOf?: Schema[];
}

const api = json("api.json");
const mcp = json("mcp.json");
const cli: Command = json("cli.json").command;

// Help text is plain text: what looks like Markdown or HTML outside code spans is escaped.
function text(value = ""): string {
  return value
    .split("`")
    .map((part, index) =>
      index % 2
        ? `\`${part}\``
        : part
            .replace(/[<>*[\]{}]/g, "\\$&")
            .replace(/(?<![\w-])--[a-z][a-z0-9-]*/g, "`$&`")
            .replace(/https:\/\/osmates\.com(\/docs[^\s,;)]*[^\s,;).])/g, "[osmates.com$1]($1)"),
    )
    .join("");
}

const cell = (value: string) => value.replace(/\s*\n\s*/g, " ").replaceAll("|", "\\|");
const plain = (value: string) => value.replaceAll("`", "").replace(/\s+/g, " ").trim();
const code = (values: unknown[]) => values.map((value) => `\`${typeof value === "string" ? value : JSON.stringify(value)}\``).join(", ");

// Commands in the reference that no release has yet.
const upcoming = /^cli\/(roam|recovery-key|vm\/authorize)(\/|$)/;

function write(file: string, title: string, description: string, body: string[], label = title): void {
  const target = path.join(pages, `${file}.md`);
  mkdirSync(path.dirname(target), { recursive: true });
  const matter = {
    title,
    description: plain(description),
    editUrl: false,
    ...(upcoming.test(file) && { banner: { content: "This needs OSMates 0.9.0, which isn't out yet." } }),
    sidebar: { label, ...(upcoming.test(file) && { badge: "0.9.0" }) },
  };
  const front = Object.entries(matter).map(([key, value]) => `${key}: ${JSON.stringify(value)}`);
  writeFileSync(target, `---\n${front.join("\n")}\n---\n\n${body.filter(Boolean).join("\n\n")}\n`);
}

function table(head: string[], rows: string[][]): string {
  if (!rows.length) return "";
  return [head, head.map(() => "---"), ...rows].map((row) => `| ${row.map(cell).join(" | ")} |`).join("\n");
}

// The examples end a command's help, each command after a "$" prompt.
function help(value = ""): { body: string; examples: string } {
  const at = value.search(/^Examples:[ \t]*$/m);
  if (at < 0) return { body: text(value), examples: "" };
  const lines = value.slice(at).split("\n").slice(1);
  const commands: string[] = [];
  let carried = false;
  for (const line of lines) {
    const command: string | undefined = /^\s*\$ (.*)$/.exec(line)?.[1] ?? (carried || /^\s*#/.test(line) ? line.trim() : undefined);
    if (command !== undefined) commands.push(carried ? `  ${command}` : command);
    carried = command?.endsWith("\\") ?? false;
  }
  return { body: text(value.slice(0, at).trim()), examples: ["```sh", ...commands, "```"].join("\n") };
}

// --- Commands

const flag = (name: Name) => (name.kind === "long" ? `--${name.name}` : `-${name.name}`);
const isLong = (argument: Argument, word: string) => argument.names?.some((name) => name.kind === "long" && name.name === word) ?? false;

function visible(command: Command, top: boolean): Argument[] {
  return (command.arguments ?? []).filter((each) => each.shouldDisplay && !isLong(each, "help") && (top || !isLong(each, "version")));
}

function children(command: Command): Command[] {
  return (command.subcommands ?? []).filter((each) => each.shouldDisplay && each.commandName !== "help");
}

function usage(words: string[], command: Command): string {
  const shown = visible(command, words.length === 1);
  const parts = shown
    .filter((each) => each.kind === "positional" || !each.isOptional)
    .map((each) => {
      const value = `<${each.valueName ?? "value"}>${each.isRepeating ? " ..." : ""}`;
      const long = each.names?.find((name) => name.kind === "long") ?? each.names?.[0];
      const part =
        each.kind === "positional" ? (each.parsingStrategy === "postTerminator" ? `-- ${value}` : value) : each.kind === "flag" ? flag(long!) : `${flag(long!)} ${value}`;
      return each.isOptional ? `[${part}]` : part;
    });
  const options = shown.some((each) => each.kind !== "positional" && each.isOptional) ? ["[options]"] : [];
  return [...words, ...options, ...parts, ...(children(command).length ? ["<subcommand>"] : [])].join(" ");
}

// A switch comes as two flags, --name and --no-name, with the same text.
function isOwnRow(argument: Argument, index: number, all: Argument[]): boolean {
  return !all.some((each) => isOpposite(each, argument));
}

function isOpposite(on: Argument, off: Argument): boolean {
  return on.names?.some((name) => off.names?.some((other) => other.name === `no-${name.name}`)) ?? false;
}

function argumentRow(argument: Argument, hasOpposite: boolean): string[] {
  const value = `<${argument.valueName ?? "value"}>`;
  const names = argument.kind === "positional" ? value : (argument.names ?? []).map(flag).join(", ") + (argument.kind === "option" ? ` ${value}` : "");
  const notes = [
    argument.isOptional ? "" : "Required.",
    text(argument.abstract),
    text(argument.discussion),
    argument.allValues?.length ? `One of ${code(argument.allValues)}.` : "",
    argument.defaultValue === undefined ? "" : `Default: \`${argument.defaultValue}\`.`,
    argument.isRepeating && argument.kind !== "positional" ? "Can be repeated." : "",
  ];
  const opposite = hasOpposite ? `, \`--no-${argument.names?.[0]?.name}\`` : "";
  return [`\`${names}\`${opposite}`, notes.filter(Boolean).join(" ")];
}

function exitStatuses(names: string[]): string {
  const own = new Set(api.cli.commands.flatMap((each: { exitStatuses: string[] }) => each.exitStatuses));
  return table(
    ["Status", "Meaning"],
    api.cli.exitStatuses
      .filter((each: { name: string }) => !own.has(each.name) || names.includes(each.name))
      .map((each: { from: number; to: number; meaning: string }) => [each.from === each.to ? String(each.from) : `${each.from} to ${each.to}`, text(each.meaning)]),
  );
}

const slug = (words: string[]) => ["cli", ...words.slice(1)].join("/");

function commandPage(words: string[], command: Command): void {
  const subcommands = children(command);
  const { body, examples } = help(command.discussion);
  const output = api.cli.commands.find((each: { command: string }) => each.command === words.slice(1).join(" "));
  write(
    slug(words),
    words.join(" "),
    command.abstract || `The ${words.join(" ")} command.`,
    [
      text(command.abstract),
      `\`\`\`sh\n${usage(words, command)}\n\`\`\``,
      body,
      examples && `## Examples\n\n${examples}`,
      subcommands.length ? "## Subcommands" : "",
      table(
        ["Command", "What it does"],
        subcommands.map((each) => [
          `[\`${words.join(" ")} ${each.commandName}\`](/docs/${slug([...words, each.commandName])})`,
          text(each.abstract) + (each.commandName === command.defaultSubcommand ? " Runs when you give no subcommand." : ""),
        ]),
      ),
      visible(command, words.length === 1).length ? "## Options" : "",
      table(["Option", "What it does"], visible(command, words.length === 1).filter(isOwnRow).map((each) => argumentRow(each, visible(command, true).some((other) => isOpposite(each, other))))),
      output?.output ? `## JSON output\n\nWith \`--json\`, it prints ${output.form === "lines" ? "one JSON value per line" : "JSON"}. ${schemaLink(output.output)}` : "",
      output?.output ? fields(output.output) : "",
      output?.alternative ? `With \`--${output.alternative.flag}\` too, the output is different. ${schemaLink(output.alternative.output)}` : "",
      output?.output ? `## Exit statuses\n\n${exitStatuses(output.exitStatuses)}` : "",
    ],
    words.length === 1 ? "All commands" : words.slice(1).join(" "),
  );
  for (const each of subcommands) commandPage([...words, each.commandName], each);
}

// --- JSON Schemas

const schemaLink = (file: string) => `The [JSON Schema](https://osmates.com/${file}) has every field.`;

function resolve(schema: Schema, defs: Record<string, Schema>): Schema {
  let node = schema;
  while (node.$ref) {
    const next = defs[node.$ref.replace("#/$defs/", "")];
    if (!next) throw new Error(`${node.$ref} isn't in the schema's $defs`);
    node = next;
  }
  return node;
}

function type(schema: Schema, defs: Record<string, Schema>): string {
  const node = resolve(schema, defs);
  const union = node.anyOf ?? node.oneOf;
  if (union) return [...new Set(union.map((each) => type(each, defs)))].join(" or ");
  if (node.items) return `${type(node.items, defs)} array`;
  return [node.type ?? (node.enum ? "string" : "any")].flat().join(" or ");
}

// The top level only. The schema has the rest.
function fields(file: string): string {
  const schema: Schema = json(file);
  const defs = schema.$defs ?? {};
  let node = resolve(schema, defs);
  if (node.items) node = resolve(node.items, defs);
  return table(
    ["Field", "Type", "What it holds"],
    Object.entries(node.properties ?? {}).map(([name, each]) => {
      const own = resolve(each, defs);
      const values = own.enum ? `One of ${code(own.enum)}.` : "";
      return [`\`${name}\``, type(each, defs), [text(each.description ?? own.description), values].filter(Boolean).join(" ")];
    }),
  );
}

function parameters(schema: Schema, prefix = ""): string[][] {
  const defs = schema.$defs ?? {};
  return Object.entries(schema.properties ?? {}).flatMap(([key, each]) => {
    const node = resolve(each, defs);
    const name = `${prefix}${key}`;
    const notes = [
      schema.required?.includes(key) ? "Required." : "",
      text(node.description),
      node.enum ? `One of ${code(node.enum)}.` : "",
      node.default === undefined ? "" : `Default: ${code([node.default])}.`,
    ];
    const inner = node.items ? resolve(node.items, defs) : node;
    const nested = inner.properties ? parameters({ ...inner, $defs: defs }, `${name}${node.items ? "[]" : ""}.`) : [];
    return [[`\`${name}\``, type(node, defs), notes.filter(Boolean).join(" ")], ...nested];
  });
}

// --- MCP tools

function toolPage(tool: { name: string; title?: string; description?: string; inputSchema: Schema; profiles: string[]; annotations?: Record<string, boolean> }): void {
  const { body, examples } = help(tool.description);
  const output = api.mcp.tools.find((each: { name: string }) => each.name === tool.name)?.output;
  const rows = parameters(tool.inputSchema);
  const { readOnlyHint = false, destructiveHint = true } = tool.annotations ?? {};
  write(`mcp/${tool.name}`, tool.name, tool.title ?? tool.name, [
    tool.title ? `${text(tool.title)}.` : "",
    body,
    `Profiles: ${code(tool.profiles)}. ${readOnlyHint ? "It only reads." : destructiveHint ? "It can change or delete things." : "It makes changes, and deletes nothing."}`,
    examples && `## Examples\n\n${examples}`,
    "## Parameters",
    rows.length ? table(["Parameter", "Type", "What it does"], rows) : "None.",
    output ? `## Output\n\n${schemaLink(output)}` : "",
    output ? fields(output) : "",
  ]);
}

function toolIndex(): void {
  const seen = new Set<string>();
  const profiles = mcp.profiles.map((profile: string) => {
    const names = mcp.tools.filter((tool: { profiles: string[] }) => tool.profiles.includes(profile)).map((tool: { name: string }) => tool.name);
    const added = names.filter((name: string) => !seen.has(name));
    for (const name of names) seen.add(name);
    return [`\`${profile}\``, String(names.length), added.map((name: string) => `[\`${name}\`](/docs/mcp/${name})`).join(", ")];
  });
  write(
    "mcp/index",
    "MCP tools",
    "Every tool of the OSMates MCP server, with its parameters and the profiles that list it.",
    [
      `An AI agent reaches OSMates through \`osmates mcp\`, an MCP server with ${mcp.tools.length} tools. To connect one, see [Connect an AI agent](/docs/agents).`,
      "## Tools",
      table(["Tool", "What it does"], mcp.tools.map((tool: { name: string; title?: string }) => [`[\`${tool.name}\`](/docs/mcp/${tool.name})`, text(tool.title)])),
      "## Profiles\n\nA profile decides which tools an agent gets. Each one has the tools of the one before it, and more.",
      table(["Profile", "Tools", "Adds"], profiles),
      "## Clients\n\n`osmates mcp install <client>` takes these names.",
      table(["Client", "Name to pass"], mcp.clients.map((client: { id: string; name: string }) => [client.name, `\`${client.id}\``])),
      "## Resources",
      table(["Resource", "What it holds"], mcp.resourceTemplates.map((each: { uriTemplate: string; title?: string; description?: string }) => [`\`${each.uriTemplate}\``, [text(each.title), text(each.description)].filter(Boolean).join(". ")])),
    ],
    "All tools",
  );
}

for (const folder of ["cli", "mcp"]) rmSync(path.join(pages, folder), { recursive: true, force: true });
commandPage(["osmates"], cli);
for (const tool of mcp.tools) toolPage(tool);
toolIndex();
