# Style

The guide follows the [Google developer documentation style guide](https://developers.google.com/style), and the
[Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web) for the names of macOS controls and
keys. This page has only what is particular to OSMates.

## Pages

- `guide/navigation.json` lists each page once. A page has no front matter and no raw HTML.
- Start with the task as the title, then one sentence that says what the page covers. The site uses that sentence as the
  page's description.
- If a page or a section needs Pro, start it with "Requires OSMates Pro.", linked to `editions.md#what-pro-adds`.
- Say each fact once, on the page that owns the topic, and link to it elsewhere. Check it against the app's source.
- Link another page by its file, such as `known-issues.md`, and the site's own pages by their full address, such as
  `https://osmates.com/docs/cli/vm/create`.
- Other pages link to headings, so check those links when you rename one.
- A screenshot is a pair: `images/<name>.png` and `images/<name>-dark.png`. Link the light one.
- A known issue has a section in `known-issues.md`, which ends with its workaround or "No workaround yet.". The pull
  request that fixes the issue removes the section.

## Words

| Write | Not |
| --- | --- |
| machine | VM, instance |
| your Mac; "this Mac" and "the other Mac" with two | the host |
| guest, guest agent | guest OS, OSMates Agent |
| AI agent, on first mention | agent |
| the OSMates engine | Hypervisor.framework |
| Apple Virtualization | Virtualization.framework |
| background service | osmatesd, the daemon |
| revert to a snapshot | restore, roll back |

Commands use `dev` as the example machine. Don't name competing products.
