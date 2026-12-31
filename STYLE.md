# Writing the docs

Follow the [Google developer documentation style guide](https://developers.google.com/style), and the [Apple Style Guide](https://support.apple.com/guide/applestyleguide/welcome/web) for the names of macOS controls and keys. This page only adds what is ours.

## Write the page whole

Write every page as if it were new, for a reader who has never seen an older version of it.

- When something changes, reread the page and rewrite what the change touches: the section, or the page if its order no longer works. Don't add a note, a bullet, or an "also" at the end of what's there.
- Don't mention what the docs or the app used to do. The [changelog](https://osmates.com/changelog) does that.
- Remove what's no longer true or no longer earns its place. A page should be able to get shorter.
- Before you commit, read the page from top to bottom. If you can tell which part came later, it isn't done.

## Voice

Write like someone on the team explaining it to a colleague at the next desk.

- Start from what the reader wants to do, or what went wrong.
- Give the reason along with the rule.
- Put the normal case first, and say it's the normal case.
- Recommend something, and say when not to follow the advice.
- Say what the reader will see when they might wonder whether it worked.
- Admit limits plainly, next to the step they affect.
- Let a sentence be as long as its thought. Short ones in a row read like a list of facts.
- Use "we" for advice and decisions, not for what the software does.

Reasons, advice, and words such as "usually" come from the source, a decision record, or someone who knows. Leave them out when you can't point to one.

## Facts

Check labels, defaults, limits, and commands against the app's source, not against another page.

## Pictures

- Use a screenshot when the reader has to find something on the screen, and a diagram when parts relate in a way that takes a paragraph to say. The text still has to work without either.
- Capture the real app, in light and dark, with nothing private in view: `src/assets/screens/<name>-light.webp` and `<name>-dark.webp`, shown with `<Screenshot name="<name>" alt="..." />`.
- Diagrams are SVG components in `src/components`, in the theme's colors.
- When the interface changes, retake the picture in the same pull request.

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

Commands use `dev` as the example machine. Don't name competing products, except where a page says which apps' machines OSMates imports. Never compare.
