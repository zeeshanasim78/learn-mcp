import { McpServer } from "@modelcontextprotocol/server";

// Builds a brand-new MCP server for one request. createMcpHandler calls this
// factory on every request, so no tool, result or user data is ever shared
// between requests (book lesson 17.4). The tools arrive in instruction 3.
export function createServer(): McpServer {
	const server = new McpServer({
		name: "learn-mcp-step-01",
		version: "0.1.0",
	});

	return server;
}
