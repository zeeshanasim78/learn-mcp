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
| 1. Git and GitHub | Yes: commit `5ab4e4d` and tag `step-00-done` are on my fork | |
| 2. The terminal | Yes | |
| 3. Reading TypeScript | Yes | |
| 4. HTTP, JSON and APIs | Yes | |
| 5. SQL basics | Yes, on the second try | 19.3, "Block 3. Count rows, or count values" |
| 6. Keeping secrets safe | Yes, on the second try | Field guide F1, "The words you will meet"; 17.8, "Where do the secrets live?" |
| 7. Working with Claude in a Claude project | Yes | |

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
- **Environment variable test (PowerShell):** after `$env:STOCKROOM_ENV = "dev"`, `echo $env:STOCKROOM_ENV` printed `dev` in the first window and nothing in a new window. Why: the variable is stored only for that terminal window's session, temporarily, while that window is open, so a new window can't see it.
- **Result:** passed.

### Check 3: Reading TypeScript

My answers about `checkStock`, without running it:

1. `checkStock({ sku: "A-1", quantity: 2.5 }, url)` returns `{ ok: false, message: "sku and a positive whole quantity are required" }`, because the quantity must be a positive whole number, and 2.5 is not whole.
2. The `await` before `fetch` makes the code wait until the result of the fetch comes back from the remote URL.
3. If the stock service answers 404, it returns `{ ok: false, message: "Stock service answered 404" }`, because `res.ok` is false and `res.status` is 404.

- **Result:** passed.

### Check 4: HTTP, JSON and APIs

I ran `curl.exe -i https://api.github.com/repos/panaversity/learn-mcp`:

1. The status code is 200, which means OK.
2. The `content-type` header is `application/json; charset=utf-8`.
3. The value of `"default_branch"` in the JSON body is `"main"`.
4. If the repo didn't exist, the status code would be 404, which means Not Found.

- **Result:** passed.

### Check 5: SQL basics

My answers about the `customers` and `orders` query:

1. The query returns one row: Karachi Foods, with a sum of 500.
2. My reason: Karachi Foods appears because the sum of its order totals is more than 100, and Lahore Traders doesn't because its sum is less than 100.
3. `customers.id` is the primary key, and `orders.customer_id` is the foreign key that points to it. `orders.id` is the primary key of `orders`.

Answers 1 and 3 are right. Answer 2 has the wrong reason: `WHERE o.total > 100` filters each order row *before* the rows are grouped and summed, not the sums. Order 12 (total 50) is removed, so Lahore Traders has no orders left. Filtering on a sum needs `HAVING`. The result column is also named `sales`, because of `AS sales`.

**Retry, after reading 19.3 "Block 3. Count rows, or count values":** if Lahore Traders had two orders of 80 and 90, it would still not appear, because the `WHERE` condition needs each single order to be more than 100, and neither is (even though together they add up to 170).

- **Result:** passed on the second try.

### Check 6: Keeping secrets safe

My answers:

1. `.dev.vars`, under `# Secrets: never commit these`, keeps it out of git. I said a `!` before a line makes it a comment.
2. I said a Worker reads its environment variables locally from a `.env` file.
3. I said the production secret is set with `echo 'NEON_URL="your_connection_string"' >> .dev.vars`.
4. If a real key is pushed to my public fork, I first delete the old key and generate a new one, then put the new key into production with `cf workers secrets update NEON_URL`.

What was right and what wasn't:

1. Partly right. `.dev.vars` and `.dev.vars.*` keep the secrets files out of git. But `!` is not a comment (comments start with `#`). It is an exception: `!.dev.vars.example` puts `.dev.vars.example` back in, so the placeholder file is committed even though `.dev.vars.*` would ignore it.
2. Not right for this bootcamp: a Worker reads local values from `.dev.vars`.
3. Not right: that command writes to the local `.dev.vars` file. A production secret is set with `cf workers secrets update NEON_URL`, which I run in my own terminal.
4. Right: rotate the key first (revoke the old one and make a new one), because deleting the commit isn't enough: my fork is public, and the key may already have been copied.

**Retry, after reading F1 and 17.8:**

1. The repo commits `.dev.vars.example` because the `!` line makes it an exception, so it does get committed.
2. Workers don't upload `.dev.vars` during deployment, as it is listed in `.gitignore`; this file is strictly for local development.
3. I run `cf workers secrets update NEON_URL` myself in the terminal because it is an interactive, one-time setup step that keeps database credentials out of the code and the command history.

Clarifications:

- `.dev.vars` holds the real values, and `.dev.vars.example` holds the same variable names with placeholder values, so anyone cloning the repo knows what to set without seeing a real key.
- `.gitignore` only controls what git commits. A deploy doesn't use `.dev.vars` because that file is for local development only; production values are stored by Cloudflare as encrypted secrets.
- I also type the secret command myself so the value never enters a chat or a file that Claude reads.

- **Result:** passed on the second try.

### Check 7: Working with Claude in a Claude project

My answers:

1. **Skill:** `build-mcp-server` answered: a remote MCP server over HTTP, hosted at a public HTTPS URL. One deployment serves both Claude and ChatGPT. Git showed no file changes from it.
2. **Permissions:** I said Claude needs "Create and edit files" (called "Code execution and file creation" in older versions), set in Claude Desktop under Settings, then Capabilities.
3. **Project setup:** yes. I forked `panaversity/learn-mcp` to my GitHub account, cloned it to my PC with GitHub Desktop, and the project's instructions say never to commit or push. The project has my fork `zeeshanasim78/learn-mcp` and my local folder `C:\GitHub\learn-mcp`.
4. **Plan and approvals:** the instructions say to propose a plan first and wait until it is approved.

What Claude said it can use in this thread:

- Read and edit files in `C:\GitHub\learn-mcp`, and run commands there (PowerShell and Git Bash), including `git` and `npx`.
- Reach my fork and Panaversity's repo through git (`git fetch` works). A rule in the instructions stops it from committing or pushing; the permission settings alone don't.
- No Cloudflare, Neon or Stripe sign-in has been used yet.
- This thread runs in auto mode, so Claude ran its commands without asking me to approve each one.

**Plan and approvals, in a new thread ("Practice plan and command approvals") with approvals turned on:** Claude posted a plan before running anything. I approved two commands: counting the files in `step-00-readiness-check` (2 files) and finding the largest one (`README.md`, 28,078 bytes). I refused the third command, copying that file to `C:\`. No files were changed.

**Permissions comparison with my project settings:**

- **Matches:** the only approved folder is `C:\GitHub\learn-mcp`, and the project's repository is my fork `zeeshanasim78/learn-mcp`. Claude has no Cloudflare, Neon or Stripe sign-in in this project. I have created my Cloudflare, Neon and other accounts myself.
- **Project instructions:** work in my local `learn-mcp` clone, read AGENTS.md first, never commit or push (I do that in GitHub Desktop), and ask before running commands.
- **Difference:** Claude's list said this thread ran in auto mode. The "ask before running commands" instruction makes Claude check with me first, but a thread's actual permission mode is chosen in the mode picker next to its prompt box.

- **Result:** passed.

## Reflection

- **What I learned:** New things I learnt here is get basics of Type Script how a function is written and it returns values and how to validate the values passed in a function. I also learnt a important concept of awaits and promise with the fetch statement. I learnt about the HTTP header and what is normally returned in the header. Another important thing is about the .gitignore file and how to mark lines out of git, how to keep the secret information from public and how to deal with the situation if you accidently send a real key on your public fork.
- **What was hard and how I got past it:** The two topics which looked a bit difficult for me to understand was setting values in the .gitignore and how to read values in production. second topic was reading and understanding a TypeScript Code as it requires understanding of many other things like inheritance, validation, inline function, handling API requests etc. For the topics which i was not able to understand like handling secret keys and reading values in the production and TypeScript. I used the claude to understand some important aspects of TypeScript and also the TypeScript documentation from https://www.typescriptlang.org/docs/ . To understand the concepts of the .gitignore i used the website https://www.w3schools.com/git/git_ignore.asp
- **What I will learn next on my own:** I will try to explore both these more to have a complete understanding of TypeScript and how to handle environment variable in the production system while keeping important keys safe.
