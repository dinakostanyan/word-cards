---
name: mac-setup-state
description: Working Node install, git identity scope and dev server commands on this Mac (set up 2026-12-25)
metadata:
  type: project
---

Set up on 2026-12-25 on this Mac (arm64, zsh, no Homebrew):

- Node 24.24.0 (npm 11.21.3) lives in `~/.local/node-v24.24.0-darwin-arm64`; PATH line is in `~/.zprofile`.
- Already-running shells may not see it: prefix `export PATH="$HOME/.local/node-v24.24.0-darwin-arm64/bin:$PATH"`.
- Git identity is set with `git config --local` in this repo only.

**Why:** the human approved installing Node and gave the identity to use; they keep their own git setup in another folder.

**How to apply:** leave global git config alone. App runs with `npm run dev` on port 5173; `npm ci`, `npm test`, `npm run typecheck` work. See RUNNING.md.
