import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

// The model reads the name, description and schema to decide when to call
// this tool, so they are written for the model, not for people.
const greetInput = z.object({
	name: z
		.string()
		.trim()
		.min(1, "Give a name to greet.")
		.max(100, "Keep the name under 100 characters.")
		.describe("The name of the person to greet, for example \"Ayesha\"."),
});

const greetOutput = z.object({
	greeting: z.string().describe("The greeting text."),
});

export function registerGreet(server: McpServer): void {
	server.registerTool(
		"greet",
		{
			title: "Greet someone",
			description:
				"Say hello to a person by name. Use this when the user asks you to greet someone or say hello to them. It doesn't look anyone up; it only builds a friendly greeting from the name given.",
			inputSchema: greetInput,
			outputSchema: greetOutput,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				idempotentHint: true,
				openWorldHint: false,
			},
		},
		async ({ name }) => {
			const result = { greeting: `Hello, ${name}! Welcome to Stockroom's MCP server.` };
			return {
				content: [{ type: "text", text: result.greeting }],
				structuredContent: result,
			};
		},
	);
}
