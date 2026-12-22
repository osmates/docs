# OSMates docs

The OSMates user guide, which osmates.com publishes at [osmates.com/docs](https://osmates.com/docs). The app is
[osmates/osmates](https://github.com/osmates/osmates).

## Write a page

1. Read [STYLE.md](STYLE.md).
2. Add `guide/<page>.md`: a `#` title, a blank line, then one sentence that says what the page covers.
3. List the page once in `guide/navigation.json`.
4. Put screenshots in `images/` as a pair, `<name>.png` and `<name>-dark.png`, and link the light one as
   `../images/<name>.png`.

## Check a page

The checks need Node 26 and lychee (`brew install lychee`):

```sh
npm run check
```

| Script | Checks |
| --- | --- |
| `check:guide` | Navigation, page shape, raw HTML, `osmates` commands, MCP tool names, osmates.com links, the clients in `agents.md`, and `requirements.md`, against `reference/` |
| `check:links` | Links between pages, their anchors, and images, offline |
| `test` | The guide check's own tests |

## Contribute

Each page on osmates.com/docs has Edit on GitHub, which opens its file here. [Contribute to OSMates](guide/contribute.md)
says where bugs, questions, and changes go.

## Update the reference

`reference/` is a copy of the app's `docs/reference` at the commit `reference/reference.lock.json` names. To copy it
again from the app's `main` on GitHub, or from a local checkout:

```sh
npm run update-reference
npm run update-reference -- --app ../osmates --commit <commit>
```

## License

The text and the screenshots of OSMates are under [CC BY 4.0](LICENSE). OSMates and its icon are trademarks; the
[trademark policy](https://osmates.com/trademarks) covers how to use them.
