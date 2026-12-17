import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const getTimeInput = z.object({
	timezone: z
		.string()
		.trim()
		.min(1)
		.max(64)
		.optional()
		.describe(
			"An IANA time zone name, for example \"Asia/Karachi\" or \"Europe/London\". Leave it out to get the time in UTC.",
		),
});

const getTimeOutput = z.object({
	timezone: z.string().describe("The IANA time zone the time is shown in."),
	localTime: z.string().describe("The current date and time in that time zone, readable by people."),
	utc: z.string().describe("The same moment as an ISO 8601 timestamp in UTC."),
});

// Intl rejects names it doesn't know, which is how we validate the time zone
// without shipping a list of every zone.
function isValidTimeZone(timeZone: string): boolean {
	try {
		new Intl.DateTimeFormat("en-US", { timeZone });
		return true;
	} catch {
		return false;
	}
}

export function registerGetTime(server: McpServer): void {
	server.registerTool(
		"get_time",
		{
			title: "Get the current time",
			description:
				"Get the current date and time, optionally in a given IANA time zone. Use this when the user asks what time or date it is, anywhere in the world. Convert a city to its IANA zone first, for example Lahore to \"Asia/Karachi\".",
			inputSchema: getTimeInput,
			outputSchema: getTimeOutput,
			annotations: {
				readOnlyHint: true,
				destructiveHint: false,
				// The answer changes every second, so a repeat call is not the same.
				idempotentHint: false,
				openWorldHint: false,
			},
		},
		async ({ timezone }) => {
			const timeZone = timezone ?? "UTC";
			if (!isValidTimeZone(timeZone)) {
				// A clear, recoverable error: the model can fix the name and retry.
				return {
					isError: true,
					content: [
						{
							type: "text",
							text: `"${timeZone}" is not an IANA time zone. Use a name like "Asia/Karachi" or "America/New_York", or leave timezone out for UTC.`,
						},
					],
				};
			}

			const now = new Date();
			const result = {
				timezone: timeZone,
				localTime: new Intl.DateTimeFormat("en-GB", {
					timeZone,
					dateStyle: "full",
					timeStyle: "long",
				}).format(now),
				utc: now.toISOString(),
			};
			return {
				content: [{ type: "text", text: `It is ${result.localTime} (${timeZone}).` }],
				structuredContent: result,
			};
		},
	);
}
