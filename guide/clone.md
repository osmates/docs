# Clone a machine

Copy a machine to try something risky, or run one command in a copy that deletes itself.

## Clone a machine

Cloning is in Terminal. In the app, [make a template](templates.md) and create machines from it instead.

To clone `dev` now, from its snapshot `clean`, or as a clone that deletes itself when it stops:

```sh
osmates vm clone dev scratch
osmates vm clone dev scratch --snapshot clean
osmates vm clone dev scratch --ephemeral
```

A running machine keeps running while it's cloned. A clone takes almost no space until it writes.

A clone has its own name, host name, MAC address, and identity. The host name comes from the clone's name unless you give `--host-name`. It keeps its source's shared folders and clipboard setting, but no forwarded ports. A Linux clone doesn't run its source's user-data again.

A clone of a [roaming machine](roaming.md) doesn't roam, and a copy parked on another Mac can't be cloned. A macOS clone may need you to [sign in to iCloud again](macos.md#use-icloud). For Xcode work, see [Run Xcode tests in a macOS machine](macos-xcode.md).

## Clone a Windows machine

A Windows clone needs `--tpm`, which says what the clone gets of its source's TPM:

| `--tpm` | The clone gets | Then |
|---|---|---|
| `copy` | The source's TPM, sealed with a key of the clone's own | Windows sees its source's TPM, and the clone holds every secret in it. |
| `replace` | A new TPM at its first start | BitLocker, where it's on, asks for its [recovery key](windows-use.md#if-windows-wont-start). Windows Hello is set up again. |

To clone `win` with a copy of its TPM:

```sh
osmates vm clone win win-test --tpm copy
```

Whether Windows Hello still signs in to a copy isn't measured yet. A clone of a template needs no `--tpm`, since a [template keeps no TPM](templates.md#make-a-template). An AI agent's `vm_clone` takes `tpm` with the same two values. A Windows clone also needs [its own license](windows.md#activate-windows).

## Run one command in a temporary clone

To run the tests of `src` in a clone of `dev`:

```sh
osmates run dev --copy-in src:/srv/src -- make -C /srv/src test
```

This clones `dev`, copies in `src`, and runs the command. Then it deletes the clone and exits with the command's status. `--copy-out` brings files back, with [quarantine information](files.md#open-files-copied-from-a-guest).

Without a machine name, `osmates run` uses the [template for agents](templates.md#the-template-for-agents). These clones have no shared folders or forwarded ports. A temporary clone of a Windows machine gets a copy of its TPM, as do the clones of [test matrices](matrix.md), [CI runners](ci-runners.md), and [trajectories](trajectories.md).
