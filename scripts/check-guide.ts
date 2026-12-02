import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";

// The checks the app's GuideTests and RequirementsDocumentTests ran on docs/guide, against reference/.

type JSONObject = Record<string, any>;

export interface Page {
  path: string;
  lines: string[];
}

export interface Guide {
  pages: Page[];
  navigation: JSONObject[];
}

interface Resources {
  cpuCount: number;
  memorySize: number;
  diskSize: number;
}

// reference/requirements.json, once the app exports it: MACOSX_DEPLOYMENT_TARGET and MachineTemplate.catalog().
export interface Requirements {
  deploymentTarget: string;
  templates: { id?: string; title: string; defaults: Resources; minimums: Resources }[];
}

export interface Reference {
  cli: JSONObject;
  mcp: JSONObject;
  api: JSONObject;
  requirements?: Requirements;
}

interface Line {
  number: number;
  text: string;
}

export function page(file: string, text: string): Page {
  return { path: file, lines: text.split("\n") };
}

function at(page: Page, number: number): string {
  return `${page.path}:${number}`;
}

function named(guide: Guide, name: string): Page | undefined {
  return guide.pages.find((page) => path.basename(page.path) === name);
}

// Each line outside fenced code.
export function prose(page: Page): Line[] {
  let fenced = false;
  const result: Line[] = [];
  page.lines.forEach((text, index) => {
    if (text.startsWith("```")) fenced = !fenced;
    else if (!fenced) result.push({ number: index + 1, text });
  });
  return result;
}

// Each line of fenced code, joined with the next when it ends with a backslash.
export function code(page: Page): Line[] {
  let fenced = false;
  let pending: Line | undefined;
  const result: Line[] = [];
  page.lines.forEach((line, index) => {
    if (line.startsWith("```")) {
      fenced = !fenced;
      return;
    }
    if (!fenced) return;
    const joined = pending ? { number: pending.number, text: `${pending.text} ${line}` } : { number: index + 1, text: line };
    if (joined.text.endsWith("\\")) {
      pending = { number: joined.number, text: joined.text.slice(0, -1) };
    } else {
      pending = undefined;
      result.push(joined);
    }
  });
  return result;
}

// Code spans in prose that start with `osmates `.
function spans(page: Page): Line[] {
  return prose(page).flatMap(({ number, text }) =>
    [...text.matchAll(/`([^`]+)`/g)]
      .map((match) => match[1])
      .filter((span) => span.startsWith("osmates "))
      .map((span) => ({ number, text: span })),
  );
}

export class Command {
  subcommands = new Map<string, Command>();
  defaultSubcommand: string | undefined;
  flags = new Set(["-h", "--help"]);
  options = new Set<string>();
  values = new Map<string, Set<string> | undefined>();
  positionalValues: { name: string; values: Set<string> | undefined }[] = [];
  positionals = 0;
  takesMorePositionals = false;

  constructor(info: JSONObject) {
    for (const argument of info.arguments ?? []) {
      const names: string[] = (argument.names ?? [])
        .filter((name: JSONObject) => typeof name.name === "string")
        .map((name: JSONObject) => (name.kind === "short" ? "-" : "--") + name.name);
      const allowed = Array.isArray(argument.allValues) ? new Set<string>(argument.allValues) : undefined;
      if (argument.kind === "flag") {
        for (const name of names) this.flags.add(name);
      } else if (argument.kind === "option") {
        for (const name of names) {
          this.options.add(name);
          this.values.set(name, allowed);
        }
      } else {
        this.positionals += 1;
        this.positionalValues.push({ name: argument.valueName ?? "an argument", values: allowed });
        this.takesMorePositionals = argument.isRepeating ?? false;
      }
    }
    for (const subcommand of info.subcommands ?? []) {
      if (typeof subcommand.commandName === "string") this.subcommands.set(subcommand.commandName, new Command(subcommand));
    }
    this.defaultSubcommand = info.defaultSubcommand;
  }

  accepts(name: string): boolean {
    return this.flags.has(name) || this.options.has(name);
  }
}

// A shell line's words: quotes, backslashes and an unquoted # comment, with |, ; and & as words of their own.
// Null when a quote is left open.
export function words(line: string): string[] | null {
  const result: string[] = [];
  let word = "";
  let started = false;
  let quote: string | null = null;
  let escaped = false;
  const finish = () => {
    if (started) result.push(word);
    word = "";
    started = false;
  };
  for (const character of line) {
    if (escaped) {
      word += character;
      escaped = false;
    } else if (quote !== null) {
      if (character === quote) quote = null;
      else if (character === "\\" && quote === '"') escaped = true;
      else word += character;
    } else if (character === "'" || character === '"') {
      quote = character;
      started = true;
    } else if (character === "\\") {
      escaped = true;
      started = true;
    } else if (/\s/.test(character)) {
      finish();
    } else if (character === "#" && !started) {
      break;
    } else if ("|;&".includes(character)) {
      finish();
      result.push(character);
    } else {
      word += character;
      started = true;
    }
  }
  if (quote !== null) return null;
  finish();
  return result;
}

// The osmates commands of a line: each run of words between |, ; and &, after an optional "$ ", that starts with osmates.
export function commandsIn(line: string): string[][] | null {
  let text = line.trim();
  if (text.startsWith("$ ")) text = text.slice(2);
  const all = words(text);
  if (!all) return null;
  const runs: string[][] = [[]];
  for (const word of all) {
    if ("|;&".includes(word) && word.length === 1) runs.push([]);
    else runs[runs.length - 1].push(word);
  }
  return runs.filter((run) => run[0] === "osmates");
}

// A word the reader replaces, such as <machine> or "$name".
function isPlaceholder(word: string): boolean {
  return (word.startsWith("<") && word.endsWith(">")) || word.startsWith("$");
}

function isNumber(word: string): boolean {
  return /^[-+]?((\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?|inf(inity)?|nan)$/i.test(word);
}

function valueProblem(value: string, name: string, allowed: Set<string> | undefined, at: string[]): string | null {
  if (!allowed || isPlaceholder(value) || allowed.has(value)) return null;
  return `\`${at.join(" ")}\` takes ${[...allowed].sort().join(", ")} for ${name}, not ${value}`;
}

// Null when osmates takes the command line; otherwise what is wrong with it.
export function commandProblem(words: string[], root: Command): string | null {
  let command = root;
  const at = ["osmates"];
  let positionals = 0;
  let index = 1;
  while (index < words.length) {
    const word = words[index];
    index += 1;
    if (word === "--") break;
    if (word.startsWith("-") && word.length > 1 && !isNumber(word)) {
      const name = word.startsWith("--") ? word.split("=")[0] : word.slice(0, 2);
      const fallback = command.defaultSubcommand;
      const subcommand = fallback === undefined ? undefined : command.subcommands.get(fallback);
      if (!command.accepts(name) && positionals === 0 && fallback !== undefined && subcommand?.accepts(name)) {
        command = subcommand;
        at.push(fallback);
      }
      if (command.flags.has(name)) continue;
      if (!command.options.has(name)) return `\`${at.join(" ")}\` has no option ${name}`;
      let value: string | undefined;
      if (word.startsWith("--") && word.includes("=")) {
        value = word.slice(word.indexOf("=") + 1);
      } else if (name === word) {
        value = words[index];
        index += 1;
      } else {
        value = word.slice(name.length);
      }
      const problem = value === undefined ? null : valueProblem(value, name, command.values.get(name), at);
      if (problem) return problem;
      continue;
    }
    if (positionals === 0 && command.subcommands.has(word)) {
      command = command.subcommands.get(word)!;
      at.push(word);
      continue;
    }
    if (positionals === 0 && command.positionals === 0 && command.subcommands.size > 0) {
      const fallback = command.defaultSubcommand;
      const subcommand = fallback === undefined ? undefined : command.subcommands.get(fallback);
      if (!subcommand || fallback === undefined) return `\`${at.join(" ")}\` has no subcommand ${word}`;
      command = subcommand;
      at.push(fallback);
    }
    positionals += 1;
    if (positionals > command.positionals && !command.takesMorePositionals) {
      return `\`${at.join(" ")}\` takes ${command.positionals} arguments, not ${word}`;
    }
    const slot = command.positionalValues[positionals - 1] ?? command.positionalValues.at(-1);
    const problem = slot ? valueProblem(word, slot.name, slot.values, at) : null;
    if (problem) return problem;
  }
  return null;
}

function names(list: JSONObject[] | undefined): string[] {
  return (list ?? []).map((item) => item.name).filter((name) => typeof name === "string");
}

function tools(reference: Reference): Set<string> {
  return new Set(names(reference.mcp.tools));
}

// Every path under schemas/ that api.json names, and the folders that hold them.
function schemas(reference: Reference): Set<string> {
  const found = new Set<string>();
  const walk = (value: unknown): void => {
    if (Array.isArray(value)) value.forEach(walk);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
    else if (typeof value === "string" && value.startsWith("schemas/")) {
      const parts = value.split("/");
      for (let count = 1; count <= parts.length; count += 1) found.add(parts.slice(0, count).join("/"));
    }
  };
  walk(reference.api);
  return found;
}

// The site's own pages, outside /docs, /changelog and /schemas.
const SITE_PAGES = new Set(["download", "privacy", "terms", "refund", "beta", "pricing", "trademarks"]);

// The app's docs/reference files the site serves under /reference.
const REFERENCE_FILES = new Set(["api.json", "managed-preferences.json", "managed-preferences.mobileconfig"]);

export function siteLinkProblem(link: string, reference: Reference): string | null {
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return "not a URL";
  }
  const parts = url.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  if (parts.length === 0 || (parts.length === 1 && SITE_PAGES.has(parts[0]))) return null;
  if (parts[0] === "reference") {
    return parts.length === 2 && REFERENCE_FILES.has(parts[1]) ? null : `no reference file ${url.pathname}`;
  }
  if (parts[0] === "schemas") {
    return schemas(reference).has(parts.join("/")) ? null : `no schema ${url.pathname}`;
  }
  if (parts[0] === "changelog" && parts.length === 1) {
    const version = url.hash.slice(1);
    return version === "" || /^\d+\.\d+\.\d+$/.test(version) ? null : `no release ${version}`;
  }
  if (parts[0] === "docs") {
    if (parts[1] === "cli") {
      let command = new Command(reference.cli.command);
      for (const name of parts.slice(2)) {
        const subcommand = command.subcommands.get(name);
        if (!subcommand) return `no command ${url.pathname}`;
        command = subcommand;
      }
      return null;
    }
    if (parts[1] === "mcp") {
      if (parts.length > 3) return `no MCP page ${url.pathname}`;
      return parts.length === 2 || tools(reference).has(parts[2]) ? null : `no tool ${parts[2]}`;
    }
    return "link a guide by its file, such as known-issues.md";
  }
  return `no page ${url.pathname}`;
}

function json(file: string): any {
  return JSON.parse(readFileSync(file, "utf8"));
}

// The CLI's ByteCount rule: the largest unit that divides the size exactly.
function size(bytes: number): string {
  for (const [unit, scale] of [["TiB", 2 ** 40], ["GiB", 2 ** 30], ["MiB", 2 ** 20], ["KiB", 2 ** 10]] as const) {
    if (bytes >= scale && bytes % scale === 0) return `${bytes / scale} ${unit}`;
  }
  return `${bytes} bytes`;
}

function describe(resources: Resources): string {
  const cpus = resources.cpuCount === 1 ? "1 CPU" : `${resources.cpuCount} CPUs`;
  return `${cpus}, ${size(resources.memorySize)} memory, ${size(resources.diskSize)} disk`;
}

type Rule = (guide: Guide, reference: Reference) => string[];

export const rules = {
  navigation(guide) {
    const listed: string[] = guide.navigation.flatMap((group) => group.pages ?? []);
    const files = guide.pages.map((page) => path.basename(page.path, ".md"));
    const problems: string[] = [];
    for (const name of new Set(listed)) {
      if (listed.filter((other) => other === name).length > 1) problems.push(`navigation.json lists ${name} more than once`);
    }
    const missing = [...new Set(listed)].filter((name) => !files.includes(name)).sort();
    if (missing.length > 0) problems.push(`navigation.json lists ${missing.join(", ")}, which have no file`);
    const unlisted = files.filter((name) => !listed.includes(name)).sort();
    if (unlisted.length > 0) problems.push(`navigation.json leaves out ${unlisted.join(", ")}`);
    if (listed[0] !== "index") problems.push("navigation.json starts with index");
    return problems;
  },

  // The site takes a page's title from its first line and its description from its first paragraph.
  pageStart(guide) {
    return guide.pages.flatMap((page) => {
      const problems: string[] = [];
      if (!page.lines[0]?.startsWith("# ")) problems.push(`${at(page, 1)}: the page starts with its # title`);
      if (page.lines[1] !== "") problems.push(`${at(page, 2)}: a blank line follows the title`);
      const summary = page.lines[2] ?? "";
      if (summary === "" || /^(#|[-*] |\||>|```|[0-9]+\. )/.test(summary)) {
        problems.push(`${at(page, 3)}: a paragraph that says what the page covers follows the title`);
      }
      return problems;
    });
  },

  // The site renders Markdown without raw HTML; a placeholder like <machine> goes in code.
  rawHTML(guide) {
    return guide.pages.flatMap((page) =>
      prose(page).flatMap(({ number, text }) =>
        [...text.replace(/`[^`]*`/g, "").matchAll(/<[A-Za-z/!?][^>]*>/g)]
          .map((match) => match[0])
          .filter((tag) => !tag.startsWith("<https://") && !tag.startsWith("<mailto:"))
          .map((tag) => `${at(page, number)}: raw HTML ${tag}`),
      ),
    );
  },

  commands(guide, reference) {
    const root = new Command(reference.cli.command);
    const problems: string[] = [];
    let checked = 0;
    for (const page of guide.pages) {
      for (const { number, text } of [...code(page), ...spans(page)]) {
        const commands = commandsIn(text);
        if (!commands) {
          if (/(^|[\s|;&$])osmates\s/.test(text)) problems.push(`${at(page, number)}: a quote is left open in ${text}`);
          continue;
        }
        for (const command of commands) {
          checked += 1;
          const problem = commandProblem(command, root);
          if (problem) problems.push(`${at(page, number)}: ${problem}`);
        }
      }
    }
    if (checked === 0) problems.push("the guide has no osmates command to check");
    return problems;
  },

  toolNames(guide, reference) {
    const known = tools(reference);
    const prefixes = new Set([...known].map((name) => name.split("_")[0]));
    return guide.pages.flatMap((page) =>
      prose(page).flatMap(({ number, text }) =>
        [...text.matchAll(/`([a-z]+)_([a-z0-9_]+)`/g)]
          .filter((match) => prefixes.has(match[1]) && !known.has(`${match[1]}_${match[2]}`))
          .map((match) => `${at(page, number)}: ${match[1]}_${match[2]} is not a tool`),
      ),
    );
  },

  siteLinks(guide, reference) {
    return guide.pages.flatMap((page) =>
      page.lines.flatMap((line, index) =>
        [...line.matchAll(/https:\/\/osmates\.com[^\s)\]>"'`]*/g)].flatMap((match) => {
          // As GitHub ends a bare link: before the punctuation that closes a sentence.
          const link = match[0].replace(/[.,;:!?]+$/, "");
          const problem = siteLinkProblem(link, reference);
          return problem ? [`${at(page, index + 1)}: ${link}: ${problem}`] : [];
        }),
      ),
    );
  },

  // agents.md names the clients `osmates mcp install` takes, as the reference has them.
  agentsClients(guide, reference) {
    const clients = names(reference.mcp.clients);
    if (clients.length < 2) return ["reference/mcp.json lists fewer than two clients"];
    const sentence = `It knows these clients: ${clients.slice(0, -1).join(", ")} and ${clients.at(-1)}.`;
    const agents = named(guide, "agents.md");
    if (!agents) return ["agents.md is missing"];
    return prose(agents).some(({ text }) => text.includes(sentence)) ? [] : [`${agents.path}: doesn't say: ${sentence}`];
  },

  // Apple's image changes size with each release, and the estimate carries the number.
  vmCreateHelp(_guide, reference) {
    const subcommand = (name: string, of: JSONObject | undefined): JSONObject | undefined =>
      (of?.subcommands ?? []).find((command: JSONObject) => command.commandName === name);
    const discussion = subcommand("create", subcommand("vm", reference.cli.command))?.discussion;
    if (typeof discussion !== "string") return ["reference/cli.json has no help for osmates vm create"];
    const sentences = discussion.split(". ").filter((sentence) => /macos/i.test(sentence) && /download/i.test(sentence));
    if (sentences.length === 0) return ["osmates vm create's help no longer says how macOS downloads"];
    return sentences
      .filter((sentence) => /\d[\d.,]*\s?(?:[GMT]i?B|(?:giga|mega|tera)bytes?)\b/i.test(sentence))
      .map((sentence) => `osmates vm create's help gives a macOS download size: ${sentence}`);
  },

  // Release notes carry these sections, with links made absolute, so each one says what to do.
  knownIssues(guide) {
    const page = named(guide, "known-issues.md");
    if (!page) return ["known-issues.md is missing"];
    const problems: string[] = [];
    const sections: { number: number; lines: string[] }[] = [];
    for (const { number, text } of prose(page)) {
      if (text.startsWith("## ")) sections.push({ number, lines: [] });
      else sections.at(-1)?.lines.push(text);
      for (const match of text.matchAll(/\]\(([^)]*)\)/g)) {
        const target = match[1];
        if (!target.startsWith("https://") && !/^[a-z0-9-]+\.md(#[a-z0-9-]+)?$/.test(target)) {
          problems.push(`${at(page, number)}: ${target} is neither a guide page nor an https URL`);
        }
      }
    }
    if (sections.length === 0) problems.push(`${page.path}: no ## section`);
    for (const section of sections) {
      if (!section.lines.some((line) => line.startsWith("Workaround: ") || line === "No workaround yet.")) {
        problems.push(`${at(page, section.number)}: the section has no Workaround: or No workaround yet.`);
      }
    }
    return problems;
  },

  // requirements.md has a row for each template's defaults and minimums, and the header.
  requirementsTable(guide, reference) {
    if (!reference.requirements) return [];
    const page = named(guide, "requirements.md");
    if (!page) return ["requirements.md is missing"];
    const rows = page.lines.filter((line) => line.startsWith("| "));
    const { templates } = reference.requirements;
    const problems = templates
      .map((template) => `| ${template.title} | ${describe(template.defaults)} | ${describe(template.minimums)} |`)
      .filter((row) => !rows.includes(row))
      .map((row) => `${page.path}: has no row ${row}`);
    if (rows.length !== templates.length + 1) {
      problems.push(`${page.path}: ${rows.length} table rows, not one for each of ${templates.length} templates and the header`);
    }
    return problems;
  },

  // Every page names the deployment target as the Mac's requirement.
  deploymentTarget(guide, reference) {
    if (!reference.requirements) return [];
    const target = reference.requirements.deploymentTarget;
    const version = target.endsWith(".0") ? target.slice(0, -2) : target;
    const problems: string[] = [];
    let found = false;
    for (const page of guide.pages) {
      const text = page.lines.join("\n");
      const stated = [...text.matchAll(/macOS ([0-9.]+) or later on a Mac with Apple silicon/g)].map((match) => match[1]);
      if (path.basename(page.path) === "requirements.md" && stated.length > 0) found = true;
      for (const other of stated.filter((other) => other !== version)) {
        problems.push(`${page.path}: says macOS ${other}, not ${version}`);
      }
    }
    if (!found) problems.push("requirements.md names no macOS version");
    return problems;
  },
} satisfies Record<string, Rule>;

export function check(guide: Guide, reference: Reference): string[] {
  return Object.values(rules).flatMap((rule: Rule) => rule(guide, reference));
}

export function load(guideFolder: string, referenceFolder: string, root: string): { guide: Guide; reference: Reference } {
  const pages = readdirSync(guideFolder)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => {
      const file = path.join(guideFolder, name);
      return page(path.relative(root, file), readFileSync(file, "utf8"));
    });
  const requirements = path.join(referenceFolder, "requirements.json");
  return {
    guide: { pages, navigation: json(path.join(guideFolder, "navigation.json")) },
    reference: {
      cli: json(path.join(referenceFolder, "cli.json")),
      mcp: json(path.join(referenceFolder, "mcp.json")),
      api: json(path.join(referenceFolder, "api.json")),
      requirements: existsSync(requirements) ? json(requirements) : undefined,
    },
  };
}

if (import.meta.main) {
  const { values } = parseArgs({ options: { guide: { type: "string" }, reference: { type: "string" } } });
  const root = path.join(import.meta.dirname, "..");
  const guideFolder = values.guide ? path.resolve(values.guide) : path.join(root, "guide");
  const referenceFolder = values.reference ? path.resolve(values.reference) : path.join(root, "reference");
  const { guide, reference } = load(guideFolder, referenceFolder, root);
  if (!reference.requirements) {
    console.error("check-guide: requirements.md not checked, the reference has no requirements.json");
  }
  const problems = check(guide, reference);
  for (const problem of problems) console.log(problem);
  if (problems.length > 0) {
    console.error(`check-guide: ${problems.length} problems`);
    process.exit(1);
  }
  console.log(`check-guide: ${guide.pages.length} pages pass`);
}
