---
title: "Uninstall OSMates"
description: "Remove OSMates and its background service from your Mac, then delete your machines if you no longer need them."
---

Remove OSMates and its background service from your Mac, then delete your machines if you no longer need them.

## Remove OSMates

1. Shut down every machine.
2. For each AI agent you connected, run `osmates mcp uninstall <client>`, with a name from `osmates mcp clients`.
3. If you set up ssh by name, run `osmates ssh-config uninstall`.
4. Choose **OSMates > Settings**, click **Command Line** in the sidebar, then turn off both switches. With Homebrew, there are none.
5. If you signed in, [sign out](/docs/account#sign-out) and remove this Mac to free its place.
6. Click **General** in the sidebar, click **Turn Off**, then click **Turn Off** again to confirm.
7. Quit OSMates and move it to the Trash. With Homebrew, run `brew uninstall --cask osmates` instead.

## Delete machines and images

Your machines stay in `~/Library/Application Support/OSMates` after you remove OSMates. Downloaded images stay in `~/Library/Caches/OSMates`, or in the folder you chose.

To delete both folders, which you can't undo:

```sh
chflags -R nouchg,nouappnd ~/Library/Application\ Support/OSMates/Audit
rm -rf ~/Library/Application\ Support/OSMates ~/Library/Caches/OSMates
```
