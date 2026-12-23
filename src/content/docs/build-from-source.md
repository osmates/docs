---
title: "Build OSMates from source"
description: "Clone the OSMates repository, sign the build with your own Apple Account, and run machines with it."
---

Clone the OSMates repository, sign the build with your own Apple Account, and run machines with it.

Most people should [download the official app](https://osmates.com/download). Build it yourself to read the code, try a change, or check that the app does what it says.

## Get the tools

You need a Mac with Apple silicon and macOS 27, Xcode 27.1 or later, [rustup](https://rustup.rs), [Homebrew](https://brew.sh), and up to 30 GB of free disk.

To install the libraries and tools the build uses:

```sh
brew install autoconf automake libtool meson ninja cmake pkgconf python@3.14 llvm spirv-llvm-translator spirv-tools
xcodebuild -downloadComponent MetalToolchain
```

## Sign with your own team

macOS runs a machine only for a program whose signature has the virtualization or hypervisor entitlement, so the build needs your signing certificate.

1. In Xcode, choose **Xcode > Settings > Accounts** and add your Apple Account. Select your team, click **Manage Certificates**, and add an **Apple Development** certificate.
2. Clone the repository:

   ```sh
   git clone https://github.com/osmates/osmates.git
   cd osmates
   ```

3. Read your team's identifier, ten letters and digits, from the certificate:

   ```sh
   security find-certificate -c "Apple Development" -p | openssl x509 -noout -subject -nameopt multiline | grep organizationalUnitName
   ```

4. Create `Configs/Local.xcconfig` with your identifier in place of `ABCDE12345`. Git ignores this file.

   ```
   DEVELOPMENT_TEAM = ABCDE12345
   OSMATES_WORKER_ENTITLEMENTS = OSMatesWorker/OSMatesWorkerWithoutUSB.entitlements
   ```

## Build and run

1. Quit the official app if you have it. Your build uses the same background service and the same machines.
2. Build the app:

   ```sh
   make build
   ```

   The first build also makes libtpms and the 3D renderers. It fetches and builds ANGLE, the longest step, and later builds reuse all of them.

3. Open it:

   ```sh
   open .build/xcode/Build/Products/Debug/OSMates.app
   ```

   If you had the official app, switch the background service to your build first, as the [development troubleshooting page](https://github.com/osmates/osmates/blob/main/docs/development/troubleshooting.md#the-daemon-runs-another-copy) shows. The same lines with the official app's path switch back.

To run lint and the unit tests, use `make check`. [Building](https://github.com/osmates/osmates/blob/main/docs/development/building.md) lists the other make targets.

Without a certificate, `make build XCODEBUILD_FLAGS=CODE_SIGNING_ALLOWED=NO` builds every program, as CI does, but that build can't run machines.

## Share a build

The MIT License covers the code, not the OSMates name or icon. A build you give to others needs a name and icon of its own, as the [trademark policy](https://osmates.com/trademarks) explains.

## Limits

- A build of your own can't pass your Mac's USB devices to a machine. Apple ties that entitlement to a provisioning profile, and only the OSMates team can make one for the app's identifier.
- It has no account sign-in, and never checks for updates.
- The account sign-in is a private package that only the official app carries. Without it, a build runs everything before OSMates 1.0, and runs as Free from 1.0.

## If a build fails

[Troubleshoot a development build](https://github.com/osmates/osmates/blob/main/docs/development/troubleshooting.md) covers a rebuilt app that doesn't match the background service already running, and Keychain asking for the device key after each build.

If `make check` or `make build` fails on a fresh clone of `main`, open an [issue](https://github.com/osmates/osmates/issues/new/choose). For a question about your setup, ask in [Q&A](https://github.com/osmates/osmates/discussions/categories/q-a) on GitHub Discussions. Include the command and the last lines it printed.
