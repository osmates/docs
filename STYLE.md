# Style

How to write a page in `guide/`. `scripts/check-style.sh` finds what a search can, outside code.

## Writing

- `guide/navigation.json` lists each page once, in one of its groups. A page has no front matter and no raw HTML: a
  placeholder such as `<machine>` goes in code.
- Link another page by its file, such as `known-issues.md#...`. Link the site's own pages absolutely, such as
  `https://osmates.com/docs/cli/vm/create` and `https://osmates.com/docs/mcp/vm_exec`, and a file of the app by its
  URL on GitHub: `https://github.com/osmates/osmates/blob/main/<path>`. The site serves the app's `api.json` and
  managed preferences files under `https://osmates.com/reference/`: link those there.
- Say each fact once, on the page that owns the topic, and link to it elsewhere. Keep a page to what a reader can act
  on, not how the app works inside. Check every fact against the app's source, not against another page.
- Keep a page's file name and the headings other pages link to. Check `x.md#anchor` links when you rename a heading.
- A known issue with an effect users see has a section in `known-issues.md`, which ends with "Workaround: ..." or
  "No workaround yet.". The pull request that finds it adds the section, and the one that fixes it removes it.
- A screenshot is a pair: `images/<name>.png` and `images/<name>-dark.png`. Link the light one.

## Page shape

1. The `#` title: the task, such as "Create a machine". A reference page's title is a noun phrase.
2. One sentence that says what the page covers. The site uses it as the page's description.
3. A line for a condition of the whole page, if it has one: "Requires OSMates Pro.", linked to
   `editions.md#what-pro-adds`. A section with a condition starts with the same line.
4. A `##` section per task, in the order the reader does them. The app's steps come before the command line.
5. `## Limits` if there are any, then an `## If ...` section for each thing that goes wrong.

## Length

- Sentences of 20 words or fewer, 25 at most. Vary the length.
- Paragraphs of 1 to 3 sentences, with one idea.
- A procedure of 7 steps at most. One action per step, or two in the same place.
- About 100 words of prose in a section, and 400 on a page, with 6 sections or fewer. Split a page past 600 words,
  past 7 sections, or when it serves two tasks done at different times.
- The default, or the fact that changes the reader's choice, goes in the first paragraph and in a heading's first two
  words.

## Voice

- "You" and the imperative. Contractions, negations too: "can't", "isn't".
- "Can" only for an optional action or a limit: "A Linux machine on the OSMates engine can't use Rosetta." Never
  "you can" to start an instruction, and never "lets you", "allows you to", or "please".
- OSMates or a machine is the subject only of what it does on its own: "Each machine saves a snapshot when it starts
  again." Software never asks, prompts, or lets: write "If you see **Open Login Items Settings**".
- Numbers and names, not adjectives. No hedges ("may", "usually") unless the behavior varies, and then say when.
- No competing product named.

## Headings

- Sentence case, with no period at the end.
- A task is a bare imperative: "Create a machine", never "How to ..." or "Creating ...". A reference section is a noun
  phrase: "Requirements". Troubleshooting starts with "If": "If creating a machine stops".
- The first words carry the topic, never a pronoun: "Open OSMates the first time", not "Open it the first time". The
  text below doesn't lean on the heading with "It ...".

## Steps

- Number the steps. Add a result to a step, as one sentence, only when the reader waits, the result is out of view,
  or they check something before the next step.
- A table when one attribute varies by system or option. A `###` per system only when the steps differ.

## Labels, menus, and keys

- Bold a label when the sentence tells the reader to act on it: where, "under **Updates**", and what, "click
  **Connect**". A label only mentioned stays plain. Copy its casing, and leave out a trailing ellipsis.
- A menu path is one bold run, with `>` only between menu items: "Choose **File > New Machine**."
- App settings: "Choose **OSMates > Settings**, then click **General** in the sidebar." Later in that section: "In
  **General** settings, ...". A new section gives the whole path again.
- System Settings: "Choose **Apple menu > System Settings**, then click **General** in the sidebar."
- Choose a menu item, click a button, and select an item in a list. Turn on a switch, and drag an item to a place.
- Mac keys are spelled out, joined by hyphens, in Apple's order (Control, Option, Shift, Command): Command-N,
  Shift-Command-N. Key symbols appear only in the shortcut table of `keyboard.md`, which opens with their legend.
- Guest keys as the guest writes them: Ctrl+Alt+Delete, Alt+F4.
- No shortcut in a step that already gives the menu path.

## Code

- Commands in `sh` blocks, without a `$` prompt. Output in a `text` block of its own, only when the reader checks or
  copies a value from it.
- A one-line lead-in says what the block does, condition first, and ends with a colon: "To install the command for
  every account on this Mac:".
- `dev` as the example machine, so a copied command runs. A placeholder such as `<name>` only for what only the reader
  knows, explained where it first appears.

## Warnings

- osmates.com prints `> [!WARNING]` as text, so the guide has no callouts yet. Put the warning in the sentence before
  the action: "To delete every machine and snapshot, which you can't undo:".
- Once the site renders them: `> [!WARNING]` for an action that loses data its label doesn't warn of, and
  `> [!IMPORTANT]` for what the task fails without. One per page, never right after a heading.

## Punctuation

- A serial comma: "Linux, macOS, and FreeBSD".
- Straight quotes and apostrophes, except in a label quoted exactly.
- No em dash, en dash, middle dot, bullet character, arrow, emoji, `...`, or `…` in prose. A range is "8 to 20".
- No period at the end of a heading, a label, or a button.
- No slogan of two or three short beats, no "not just X, but Y", no "-ing" tail that sells (", making it ..."), and no
  bold label with a colon at the start of a list item.
- No exclamation marks, no spaced hyphen used as a dash, no question that reveals an answer ("The result?").
- No "e.g.", "i.e.", "and/or", "simply", "basically", "in order to", "please", or "note that". No chat phrases ("Let's",
  "Here's how") and no summary at the end ("In summary", "Overall").
- No filler adjectives or verbs: "powerful", "seamless", "robust", "intuitive", "leverage", "utilize", "enhance",
  "comprehensive" and the rest of the list in `scripts/check-style.sh`.

## Terms

| Write | Not | Note |
| --- | --- | --- |
| machine | VM, virtual machine, instance | Commands say `vm`. |
| your Mac | the host, the host Mac | With two Macs: "this Mac" and "the other Mac". |
| guest | guest OS | The system inside a machine. |
| guest agent | the agent, OSMates Agent | OSMates Agent only as the app's name in macOS privacy settings. |
| AI agent | agent, on first mention | Then "agent", except on a page that also has the guest agent. |
| the OSMates engine | OSMates' own engine, Hypervisor.framework | Runs Windows, FreeBSD, and the Linux machines created on it. |
| Apple Virtualization | Virtualization.framework, Apple's Virtualization framework | Runs macOS and Linux. |
| background service | osmatesd, the daemon | `osmatesd` only in code and logs. |
| revert | restore, roll back, go back | To a snapshot, as **Revert** says. |

A step that sets **Engine** quotes the choice as the app shows it.
