Live server: https://learn-mcp-step-01.webdevsols.workers.dev/mcp

# Step 01 notes: Hello World

Live server: https://learn-mcp-step-01.webdevsols.workers.dev/mcp
Route: Semester edition / On my own / FDE Hackathon   (keep one)
Hours: in class ___ · at home ___ · total ___

## What I built and how to run it

A small remote MCP server on Cloudflare Workers. It has two tools:

- `greet` says hello to a person by name.
- `get_time` gives the current date and time, in UTC or in a time zone such as `Asia/Karachi`.

It builds a new `McpServer` for every request, so nothing is shared between users. There is no sign-in yet (that comes in step 4), so anyone with the URL can call these two tools.

Run every command from inside `step-01-hello-world/`.

### Run it locally

```bash
npm install
npm run dev
```

The local MCP URL is `http://localhost:5173/mcp`. Use `localhost`, not `127.0.0.1`, which doesn't answer on my PC.

Keep that window open. In a second one, call the tools with the MCP Inspector's command line:

```bash
npx -y @modelcontextprotocol/inspector@2.20.0 --cli http://localhost:5173/mcp --method tools/list
npx -y @modelcontextprotocol/inspector@2.20.0 --cli http://localhost:5173/mcp --method tools/call --tool-name greet --tool-arg name=Zeeshan
```

I use the command line because the Inspector's web page shows "Browser connection limit reached" in Chrome and Edge on my PC, most likely because of Kaspersky's web scanning.

### Test it

```bash
npm run typecheck
npm test
```

The test sends 20 `greet` calls at the same time, each with a different name, and checks that every reply has its own name. It does this in both the current MCP request format (2026-07-28) and the older one (2025-11-25). It fails if all requests share one `McpServer`.

### Deploy it

```bash
npx cf auth login
npm run deploy
```

The first command opens Cloudflare in the browser for me to approve. The second builds the Worker and publishes it. A new Cloudflare account must first choose a `workers.dev` subdomain in the dashboard, under **Workers & Pages**; mine is `webdevsols`. After a code change, I deploy again to update the live server.

### Connect it

Both use the live URL above, with no sign-in:

- **Claude:** **Customize → Connectors**, then add a custom connector.
- **ChatGPT:** **Plugins**, then add a custom MCP server.

## My decisions

<!-- Your own words: what you chose, and anything Claude proposed that you changed, refused or fixed, and why. -->

## Practice

Practice: 1 _, 2 _, 3 _, 4 _, 5 _, 6 _, 7 _, 8 _, 9 _, 10 _, 11 _, 12 _, 13 _, 14 _, 15 _

## Reflection

- What I learned:
- What was hard, and how I got past it:
- What I will learn next on my own:
