import { globSync, readFileSync } from "node:fs";
import path from "node:path";

// Every `osmates` command and option the pages show has to exist in the app's reference.

interface Command {
  commandName: string;
  defaultSubcommand?: string;
  subcommands?: Command[];
  arguments?: { names?: { kind: string; name: string }[] }[];
}

const root = path.join(import.meta.dirname, "..");
const cli = JSON.parse(readFileSync(path.join(root, "reference/cli.json"), "utf8")).command as Command;
const problems: string[] = [];

function check(words: string[], where: string) {
  let command = cli;
  const trail = ["osmates"];
  while (words.length) {
    const next = command.subcommands?.find((item) => item.commandName === words[0]);
    if (!next) break;
    command = next;
    trail.push(words.shift() as string);
  }
  const first = words[0];
  if (command.subcommands?.length && first && /^[a-z][a-z-]*$/.test(first)) problems.push(`${where}: no command "${trail.join(" ")} ${first}"`);
  const fallback = command.subcommands?.find((item) => item.commandName === command.defaultSubcommand);
  const known = new Set([...(command.arguments ?? []), ...(fallback?.arguments ?? [])].flatMap((argument) => (argument.names ?? []).map(({ kind, name }) => (kind === "long" ? `--${name}` : `-${name}`))));
  for (const word of words) {
    if (word === "--") break;
    const option = /^--[a-z0-9][a-z0-9-]*/.exec(word)?.[0];
    if (option && !["--help", "--version"].includes(option) && !known.has(option)) problems.push(`${where}: "${trail.join(" ")}" has no ${option}`);
  }
}

for (const file of globSync("src/content/docs/*.{md,mdx}", { cwd: root })) {
  if (path.basename(file) === "cli.md") continue;
  const text = readFileSync(path.join(root, file), "utf8");
  const fences = [...text.matchAll(/^ *```(?:sh|bash|zsh|console|yaml|toml|fish)[^\n]*\n([\s\S]*?)^ *```/gm)].map((match) => match[1] ?? "");
  const inline = [...text.replace(/^ *```[\s\S]*?^ *```/gm, "").matchAll(/`(osmates [^`\n]+)`/g)].map((match) => match[1] ?? "");
  for (const code of [...fences, ...inline]) {
    for (const line of code.replace(/\\\n\s*/g, " ").split("\n")) {
      const call = /(?:^|[|;&(]\s*|\bsudo |^\s*(?:- )?(?:run|command): *|=\S+ )osmates ([^|;&#)]*)/.exec(line.trim());
      if (call) check((call[1] ?? "").trim().split(/\s+/), file);
    }
  }
}

if (problems.length) {
  console.error([...new Set(problems)].join("\n"));
  process.exit(1);
}
