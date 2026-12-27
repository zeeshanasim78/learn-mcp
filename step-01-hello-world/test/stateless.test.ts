import { exports } from "cloudflare:workers";
import { expect, test } from "vitest";
import { z } from "zod";

const REQUEST_COUNT = 20;

// Clients use one of two request formats today, and the server answers both.
// "2026-07-28" is the current spec. "2025-11-25" is the older format, which
// some clients still use. Its replies are streamed, so requests overlap for
// longer, and it is the case that fails if requests ever share one McpServer.
const protocolVersions = ["2026-07-28", "2025-11-25"] as const;
type ProtocolVersion = (typeof protocolVersions)[number];

// Parsing the reply with a schema checks its shape at runtime, so the test
// never has to trust an untyped JSON value.
const greetResponse = z.object({
	id: z.number(),
	result: z.object({
		content: z.array(z.object({ type: z.literal("text"), text: z.string() })).length(1),
		structuredContent: z.object({ greeting: z.string() }),
	}),
});

// The current spec repeats the method and tool name in headers, and describes
// the client in _meta, because there is no handshake to remember them from.
function buildRequest(version: ProtocolVersion, id: number, name: string): Request {
	const isCurrent = version === "2026-07-28";
	return new Request("http://example.com/mcp", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json, text/event-stream",
			"MCP-Protocol-Version": version,
			...(isCurrent && { "Mcp-Method": "tools/call", "Mcp-Name": "greet" }),
		},
		body: JSON.stringify({
			jsonrpc: "2.0",
			id,
			method: "tools/call",
			params: {
				name: "greet",
				arguments: { name },
				...(isCurrent && {
					_meta: {
						"io.modelcontextprotocol/protocolVersion": version,
						"io.modelcontextprotocol/clientInfo": { name: "stateless-test", version: "1.0.0" },
						"io.modelcontextprotocol/clientCapabilities": {},
					},
				}),
			},
		}),
	});
}

// A reply is either plain JSON or an event stream whose "data:" line holds the
// same JSON.
function readJson(response: Response, body: string): unknown {
	if (!response.headers.get("content-type")?.includes("text/event-stream")) {
		return JSON.parse(body);
	}
	const data = body.split("\n").find((line) => line.startsWith("data:"));
	if (data === undefined) throw new Error(`No data line in the event stream: ${body}`);
	return JSON.parse(data.slice("data:".length));
}

async function callGreet(version: ProtocolVersion, id: number, name: string) {
	// Calls this Worker's own fetch handler, inside the Workers runtime.
	const response = await exports.default.fetch(buildRequest(version, id, name));
	const body = await response.text();
	// Including the body here means a failure shows the server's own error.
	expect(response.status, body).toBe(200);
	return greetResponse.parse(readJson(response, body));
}

test.each(protocolVersions)(
	"20 concurrent greet calls each get their own name back (%s)",
	async (version) => {
		// Zero-padded so that no name is part of another ("Learner-1" is inside
		// "Learner-10"), which would make a mix-up harder to spot.
		const callers = Array.from({ length: REQUEST_COUNT }, (_, index) => ({
			id: index + 1,
			name: `Learner-${String(index + 1).padStart(2, "0")}`,
		}));

		// Promise.all starts every request before waiting for any of them, so
		// they can overlap. Awaiting them one by one would never expose shared
		// state.
		const responses = await Promise.all(
			callers.map(({ id, name }) => callGreet(version, id, name)),
		);

		expect(responses).toHaveLength(REQUEST_COUNT);
		for (const [index, { id, name }] of callers.entries()) {
			// An exact match also proves that no other caller's name is in the reply.
			const greeting = `Hello, ${name}! Welcome to Stockroom's MCP server.`;
			expect(responses[index]).toEqual({
				id,
				result: {
					content: [{ type: "text", text: greeting }],
					structuredContent: { greeting },
				},
			});
		}
	},
);
