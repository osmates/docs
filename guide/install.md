# Install OSMates

Download OSMates or install it with Homebrew, open it the first time, start its background service, and add the `osmates` command to Terminal.

Requires macOS 26.4 or later on a Mac with Apple silicon.

## Download OSMates

Download the disk image, named `OSMates-<version>.dmg`, from [osmates.com/download](https://osmates.com/download). Everyone gets the same app, which runs Free until you [sign in](account.md) to use Pro or Team.

To install OSMates and its `osmates` command with [Homebrew](https://brew.sh) instead:

```sh
brew install --cask osmates
```

Either way, later versions come in the app, as [Update OSMates](update.md) explains. To build OSMates yourself, see [Build OSMates from source](build-from-source.md).

## Check the download

Each file OSMates releases has an attestation: a signed record of the GitHub Actions build that made it.

To check the disk image with the [GitHub CLI](https://cli.github.com), signed in with `gh auth login`:

```sh
gh attestation verify OSMates-<version>.dmg -R osmates/osmates
```

`Verification succeeded!` means the file came from the osmates/osmates build and hasn't changed since. Versions up to 0.3.1 have no attestation.

## Open OSMates the first time

1. If you downloaded the disk image, open it, then drag **OSMates** onto **Applications** in its window.
2. Open OSMates from **Applications**. If you see a warning about an app downloaded from the internet, click **Open**.
3. In the Welcome to OSMates window, choose an answer on each page, as [Set up OSMates](welcome.md) explains.

The welcome window starts the background service and creates your first machine. The library stays hidden until you finish it. To see the library before that, choose **Window > Library**.

## Start the background service

The background service runs your machines, so they keep running after you close OSMates' windows or quit it. The welcome window starts it when you click **Continue** on Run Machines in the Background. macOS then lists OSMates in Login Items & Extensions. If a macOS notification about background items appears, it's about OSMates.

If you see **Open Login Items Settings**:

1. Click **Open Login Items Settings**.
2. Under **App Background Activity**, turn on **OSMates**.
3. Return to OSMates, which goes on by itself once the service runs.

To check the service later, choose **OSMates > Settings**, then click **General** in the sidebar. Status reads On while the service runs. If it reads Off, click **Turn On**.

## Add the command line

If you installed OSMates with Homebrew, the `osmates` command came with it, so start at step 3.

1. Choose **OSMates > Settings**, then click **Command Line** in the sidebar.
2. Turn on **osmates in Terminal** and **Add ~/.local/bin to the PATH**.
3. Open a new Terminal window and run `osmates status`. It shows whether the background service is running.

The second switch adds two lines to your shell's startup file, after a backup:

| Shell | File |
|---|---|
| zsh | `~/.zprofile` |
| bash | The first of `~/.bash_profile`, `~/.bash_login`, and `~/.profile` that exists, or a new `~/.bash_profile` |
| fish | `~/.config/fish/conf.d/osmates.fish` |

With another shell, `ZDOTDIR`, or `XDG_CONFIG_HOME`, add `~/.local/bin` to your PATH yourself.

To install the command for every account on this Mac instead:

```sh
sudo mkdir -p /usr/local/bin && sudo ln -sfn /Applications/OSMates.app/Contents/Helpers/osmates /usr/local/bin/osmates
```

## Uninstall OSMates

1. Shut down every machine.
2. For each AI agent you connected, run `osmates mcp uninstall <client>`, with a name from `osmates mcp clients`.
3. If you set up ssh by name, run `osmates ssh-config uninstall`.
4. Choose **OSMates > Settings**, click **Command Line** in the sidebar, then turn off both switches. With Homebrew, there are none.
5. If you signed in, [sign out](account.md#sign-out) and remove this Mac to free its place.
6. Click **General** in the sidebar, click **Turn Off**, then click **Turn Off** again to confirm.
7. Quit OSMates and move it to the Trash. With Homebrew, run `brew uninstall --cask osmates` instead.

Your machines stay in `~/Library/Application Support/OSMates`, and downloaded images in `~/Library/Caches/OSMates` or the folder you chose. To delete both folders, which you can't undo:

```sh
chflags -R nouchg,nouappnd ~/Library/Application\ Support/OSMates/Audit
rm -rf ~/Library/Application\ Support/OSMates ~/Library/Caches/OSMates
```

With Homebrew, `brew uninstall --cask --zap osmates` moves both folders and OSMates' settings to the Trash. Before you empty the Trash, run `chflags -R nouchg,nouappnd ~/.Trash/OSMates*/Audit`.

## If OSMates says to move it

OSMates can't run its background service or update itself from its disk image, or from a temporary copy macOS made of it. Before any window opens, OSMates shows an alert about moving it to Applications.

1. Click **Show in Finder**. OSMates quits, and Finder shows the copy to move.
2. Drag **OSMates** to the **Applications** folder.
3. Open OSMates from **Applications**.

Move it with Finder. A copy made in Terminal shows the alert again.
