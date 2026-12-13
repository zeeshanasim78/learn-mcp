# Step 00: Readiness check notes

## Tool versions

Checked on 13 December 2026 (Check 2).

| Tool | Version |
| --- | --- |
| Node.js | v24.22.1 |
| npm | 11.21.0 |
| Git | 2.56.1.windows.2 |
| Cloudflare CLI (`npx cf`) | 1.1.0 |

## The seven checks

| Check | Passed? | What I read |
| --- | --- | --- |
| 1. Git and GitHub | Partly: fork and clone verified; commit, tag and push in GitHub Desktop still to do | |
| 2. The terminal | Yes | |
| 3. Reading TypeScript | | |
| 4. HTTP, JSON and APIs | | |
| 5. SQL basics | | |
| 6. Keeping secrets safe | | |
| 7. Working with Claude in a Claude project | | |

## Details

### Check 1: Git and GitHub (fork and clone)

Checked on 13 December 2026. Claude only read the repo and ran `git fetch`; nothing was changed, committed or pushed.

- **Git installed:** `git version 2.56.1.windows.2`.
- **Fork and clone:** my fork https://github.com/zeeshanasim78/learn-mcp is cloned into `C:\GitHub\learn-mcp`.
- **Remotes:** `origin` is my fork (`https://github.com/zeeshanasim78/learn-mcp.git`), and `upstream` is `https://github.com/panaversity/learn-mcp.git`.
- **Branch:** `main`, tracking `origin/main`.
- **Local vs my fork:** after a fresh fetch, 0 commits ahead and 0 behind. Both are at `ae9a947` (Merge pull request #1 from panaversity/main).
- **Local changes:** none. The working tree was clean, with no untracked files or stashes.
- **Branches and tags on my fork:** only `main`, and no tags yet.
- **Local vs Panaversity:** my `main` is 1 commit ahead of `upstream/main`. That commit is only the merge from syncing my fork, so I am up to date with Panaversity.
- **Local tag `deadline-extended`:** it came from the Panaversity repo and is not on my fork. I won't push tags in bulk; I'll push only my own `step-NN-done` tags.
- **Panaversity's `feedback/...` branches:** they belong to Panaversity and don't affect my work.
- **Result:** the clone is correct and matches GitHub exactly. Still to do for this check: commit, tag and push in GitHub Desktop.

### Check 2: The terminal

Checked on 13 December 2026. No files were edited.

- `node --version` printed v24.22.1, exactly the minimum (24.22.1). `npm --version` printed 11.21.0, `git --version` printed 2.56.1.windows.2 and `npx cf --version` printed 1.1.0. Nothing is missing.
- The repo root has no `package.json`, so `npx` fetched `cf` temporarily into npm's cache, not into my folder. Before running it, Claude checked that it is Cloudflare's official package: its description is "The Cloudflare CLI", it is published by Cloudflare's Workers team, and its source is github.com/cloudflare/cf. From Step 01, each step installs `cf` as a development package, and Claude runs it from the step folder.
- **Skills Claude can use** (vendored in `.claude/skills/`):
  - **build-mcp-server:** the starting point for building an MCP server: choosing how it's deployed, designing tools and adding auth.
  - **build-mcp-app:** adds interactive UI widgets (MCP Apps) that show inside the chat, used from Step 09.
  - **build-mcpb:** packages a local MCP server as an installable bundle; rarely needed, because this bootcamp builds remote servers.
- These skills still show older patterns, such as the `McpAgent` class, Wrangler and SDK v1. Where a skill and a step disagree, follow the step.
- **Result:** passed.
