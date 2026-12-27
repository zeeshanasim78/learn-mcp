import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// Deployment settings for this step's Worker. Each step deploys as its own
// Worker (learn-mcp-step-NN), so earlier steps stay live while being graded.
export default defineConfig({
	worker: {
		name: "learn-mcp-step-01",
		// The day this step was created, in UTC. It fixes which runtime behaviour
		// the Worker gets. Node.js compatibility is on by default for dates from
		// 2026-08-04, so no extra flag is needed.
		compatibilityDate: "2026-12-17",
		entrypoint,
	},
});
