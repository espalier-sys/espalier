---
title: Connect an editor over SSH
description: Connect VS Code, Cursor, Zed, or ssh to a Greenhouse machine through the Espalier CLI. Only the host of a machine can connect over SSH.
sidebar:
  order: 5
---

To work on a Greenhouse session in VS Code, Cursor, Zed, or a terminal, connect to the machine over SSH. The connection goes through the Espalier server, so the machine does not need to accept connections from the internet, and you keep the tools and settings of your own editor.

Your SSH client runs `espalier sandbox proxy` as its `ProxyCommand`. That command carries the connection over an authenticated WebSocket to the Espalier server, and from there to the machine.

## Prerequisites

- Host access to the machine. The server refuses this connection for guests, because the machine holds the host's credentials. Superadmins can also connect.
- A running machine.
- The [Espalier CLI](/cli/), installed and signed in.
- If the CLI authenticates with an [API token](/account/tokens/), the `exec` scope on that token. To create one, run `espalier auth token create --scope exec`.

## 1. Configure SSH

Run the following command on each computer that you connect from:

```bash
espalier sandbox ssh-config --install
```

The command makes these changes. You can run it more than once.

1. It generates a key at `~/.espalier/ssh/id_ed25519`, unless one exists.
2. It registers the public key as an [SSH identity](/account/ssh-identities/) on your account. Every machine you host trusts all of your identities.
3. It writes `~/.espalier/ssh/config` with one block for all of your machines:

   ```text
   Host espalier-*
     User dev
     IdentityFile ~/.espalier/ssh/id_ed25519
     IdentitiesOnly yes
     ProxyCommand "/path/to/espalier" sandbox proxy --host '%n'
     StrictHostKeyChecking accept-new
     UserKnownHostsFile ~/.espalier/ssh/known_hosts
     ServerAliveInterval 30
   ```

4. It adds `Include ~/.espalier/ssh/config` to `~/.ssh/config`.

## 2. Connect

To open the current session in an editor:

1. In the workspace title bar, select the editor button. It shows the editor you used last.
2. To choose another editor, open the menu next to the button.
3. Select **VS Code**, **Cursor**, or **Zed**. The **Terminal** item gives you the `ssh` command to copy.

The editor opens the session's worktree, for example `/persist/home/.worktrees/app/fix-login-a1b2c3`. VS Code requires the Remote - SSH extension.

| Editor  | Link                                                           |
| ------- | -------------------------------------------------------------- |
| VS Code | `vscode://vscode-remote/ssh-remote+espalier-<name>/<worktree>` |
| Cursor  | `cursor://vscode-remote/ssh-remote+espalier-<name>/<worktree>` |
| Zed     | `zed://ssh/espalier-<name>/<worktree>`                         |

To connect from a terminal, use the machine's name:

```bash
ssh espalier-my-machine
scp ./notes.md espalier-my-machine:~/
```

The connection is ordinary SSH. Port forwarding, agent forwarding, `rsync`, and `scp` work.

## Connect without changing your SSH config

`espalier sandbox ssh` opens a shell without the setup above. Add `--start` to start a stopped machine first. Arguments after `--` go to `ssh`.

```bash
espalier sandbox ssh my-machine --start
espalier sandbox ssh my-machine -- -L 3000:localhost:3000
```

To print a `Host` block for a machine and paste it into a config by hand, run `espalier sandbox ssh-config my-machine`.

## Host keys

Each machine generates SSH host keys on first boot and stores them in `/persist/hostkeys`. A stop or start does not change them.

When the proxy connects, the CLI fetches the machine's current host keys from Espalier and updates `~/.espalier/ssh/known_hosts`. This covers a machine that you deleted and recreated under the same name. The CLI does not change `~/.ssh/known_hosts`.

You can now open any session you host in your editor. To prepare each new worktree with dependencies, [configure a setup script](/greenhouse/scripts/).

## Related resources

- [Troubleshooting Greenhouse](/greenhouse/troubleshooting/#ssh-reports-that-the-host-key-changed) - Fix a changed host key or a refused public key.
