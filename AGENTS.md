# OSMates docs

The user guide that osmates.com renders at `https://osmates.com/docs/<page>`. The app is
[osmates/osmates](https://github.com/osmates/osmates).

Claude Code loads this file through `CLAUDE.md`.

## Repository map

- `guide/`: one Markdown file per page. `navigation.json` lists every page once, in its group.
- `images/`: screenshots, each a light and dark pair.
- `reference/`: the app's CLI, MCP, and API reference at the commit `reference.lock.json` names.
- `scripts/`: `check-guide.ts` and its tests, and `update-reference.ts`.
- `STYLE.md`: the rules for every page.

## Commands

```sh
npm run check                                     # everything CI runs, needs Node 26 and lychee
npm run update-reference                          # the reference from the app's main on GitHub
npm run update-reference -- --app ../osmates --commit <commit>
```

## Write a page

- Read `STYLE.md` first.
- Check every fact against the app's source at the `main` the change describes, right before you commit. Not against
  another page.
- `npm run check` can't catch a fact that's wrong but well formed: a default, a label, a menu path, or a limit.

## Work with the app repository

- A docs change for an app change opens as a draft pull request whose description names the app pull request
  (`osmates/osmates#123`). Pin `reference/` at that pull request's head commit. Once it merges, pin the merged commit
  on `main` and mark the docs pull request ready.
- Every night, CI copies the reference from the app's `main` and runs `check-guide.ts` against it. While that fails, it
  keeps an issue open: "The guide drifts from the app's main". Fix the guide and update `reference/` in one pull
  request.

## Commits and pull requests

- Conventional Commits, one line: `docs:` for pages, `ci:` or `chore:` for tooling.
- A pull request description lists what changed, as bullets.
