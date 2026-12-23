# OSMates docs

The documentation at [osmates.com/docs](https://osmates.com/docs), built with [Starlight](https://starlight.astro.build). The app is [osmates/osmates](https://github.com/osmates/osmates).

Read `STYLE.md` before you write. The rule agents break most: write the page whole, as new docs. Don't patch a sentence onto it.

## Layout

- `src/content/docs/`: one page per file. `cli/`, `cli.md`, and `mcp/` are generated, so don't edit them.
- `src/sidebar.mjs`: the tabs and the order of pages.
- `src/components/`, `src/assets/`: diagrams and screenshots.
- `reference/`: the app's own CLI, MCP, and API reference, at the commit in `reference/VERSION`.
- `_redirects`: old addresses. Add one when a page moves, because released apps link to the docs.

## Commands

```sh
npm run dev       # write with live reload
npm run build     # the site, with a check of every link
npm run check     # the osmates commands and options in the pages exist
npm run preview   # the build, served the way Cloudflare serves it
scripts/update-reference.sh [ref]   # copy the reference from the app
```

## Pull requests

- For a change in the app, open a draft that names the app's pull request. Mark it ready once that merges, with `reference/` at the merged commit.
- Conventional Commits, one line. The description lists what changed, as bullets.
