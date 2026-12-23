---
title: "Create a Linux server"
description: "A Debian, Ubuntu, or Fedora server starts from its vendor's cloud image and has no desktop."
---

A Debian, Ubuntu, or Fedora server starts from its vendor's cloud image and has no desktop.

## Create a server

1. Choose **File > New Machine**.
2. Select **Debian**, **Ubuntu**, or **Fedora**, then set **Edition** to **Server**. The form's title names the release, such as Debian 13 (trixie).
3. Enter a **Name**.
4. Click **Create**. The server starts once it's made.

The first machine from an image downloads it. The account has your Mac's user name, your SSH keys, sudo without a password, and the [password](#give-the-account-a-password) you gave, if any. Your public keys from `~/.ssh` are already on under **Public Keys** in **Customize**.

To list the images, then create and start a server in Terminal:

```sh
osmates vm images
osmates vm create dev --image debian-13 --ssh-key ~/.ssh/id_ed25519.pub
osmates vm start dev --wait agent
```

Add `--user` for another account name. Connect with `osmates ssh dev`, or [find its address](/docs/network#check-a-machines-network). For a desktop, see [Create a Linux desktop](/docs/linux-desktop), or [add a display](/docs/linux-use#add-a-display) to a server.

## Give the account a password

A password signs you in at the console and answers admin prompts. SSH takes your keys only, with or without a password, and sudo asks for no password. OSMates sends the guest a hash of the password and keeps neither.

To give one in New Machine, click **Customize**, then enter it in **Password** and **Verify** under **Account**. Click **Done**, then **Create**.

To create a server with a password in Terminal, pipe it in:

```sh
printf '%s\n' "$PASSWORD" | osmates vm create dev --image debian-13 --password-stdin
```

A clone has its source's password once the source has started.

To set or change the password in a machine, connect with `osmates ssh dev`, then run:

```sh
sudo passwd "$USER"
```

A clone of a machine created without a password locks a password set this way. Run `sudo passwd -u "$USER"` in the clone to unlock it.

## Set the language and keyboard

A server starts with your Mac's language, region, time zone, and keyboard layouts. To change them, click **Customize** in New Machine and look under **Language & Region**. In Terminal:

```sh
osmates vm create dev --language de --region DE --time-zone Europe/Berlin --keyboard de
```

- `--keyboard` takes up to 4 layouts, such as `fr` or `us(dvorak)`. Alt+Shift switches between them.
- Fedora 44 Cloud has English locales only, and keeps its own for another language.
- User-data that sets `locale`, `timezone`, or `keyboard` wins.

`osmates vm info dev` shows what the machine got.

## Run a server on the OSMates engine

A server runs on Apple Virtualization unless you choose the OSMates engine at creation. The engine can't change later.

1. In New Machine, click **Customize**.
2. Set **Engine** to **OSMates**, then click **Done**.
3. Click **Create**.

To do the same in Terminal:

```sh
osmates vm create dev --image debian-13 --engine hypervisor
```

There, a server has sound, your Mac's battery, and back and forward mouse buttons, but no Rosetta or Secure Boot. [What each system supports](/docs/engines) compares the engines.

## Make one from any disk image

1. In New Machine, select **Disk Image or ISO**, then set **From** to **Disk Image**.
2. Click **Choose** beside **Disk Image**, and select an arm64 disk image.

For an image on the web, set **Source** to **URL** in step 2, then enter the URL. Enter the checksum, or click **Use Checksum File** if you see it, and check that the file is the vendor's.

To create one in Terminal from a file, or from a URL and its checksum:

```sh
osmates vm create box --image ~/Downloads/alpine.qcow2
osmates vm create web --image https://download.opensuse.org/distribution/leap/16.0/appliances/Leap-16.0-Minimal-VM.aarch64-Cloud.qcow2 \
    --checksum https://download.opensuse.org/distribution/leap/16.0/appliances/Leap-16.0-Minimal-VM.aarch64-Cloud.qcow2.sha256
```

`--checksum` takes `sha256:<hex>`, `sha512:<hex>`, a bare digest, or a checksum file's URL. Without it, nothing downloads.

| Format | Accepted |
|---|---|
| qcow2 | Without zstd compression, a backing file, or an external data file |
| RAW | Plain or xz-compressed |
| tar | xz-compressed, holding `disk.raw` or a single file |
| ASIF | Yes |

x86_64 images, images the firmware can't start, and [kernels built for 64 KiB pages](/docs/not-yet#apples-limits) are refused. An image without cloud-init needs the [guest agent installed by hand](/docs/linux-iso#install-the-guest-agent-by-hand).

## Add your own user-data

1. In New Machine, select a Linux system, then click **Customize**.
2. Under **Advanced**, click **Choose** beside **User Data**, and select your file.
3. Click **Done**, then **Create**.

To do the same in Terminal:

```sh
osmates vm create api --user-data setup.yaml
```

User-data runs once, at the first boot, beside OSMates' setup, and your values win. Use up to 1 MiB of cloud-config, a script, or a MIME document, gzipped or not. Another desktop for Debian, Ubuntu, or Fedora goes here too.

- On Fedora, set `fqdn` or `prefer_fqdn_over_hostname: false` with `hostname`.
- A `users` value written as a string or map removes OSMates' account.
- Turning off cloud-init's users or per-boot scripts can remove the account or guest agent.
