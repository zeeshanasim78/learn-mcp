import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// Deployment settings for this step's Worker. Each step deploys as its own
// Worker (learn-mcp-step-NN), so earlier steps stay live while being graded.
export default defineConfig({
	worker: {
		name: "learn-mcp-step-01",
		// Today's date in UTC. No nodejs_compat flag: Node.js compatibility is
		// on by default for compatibility dates from 2026-08-04.
		compatibilityDate: "2026-12-17",
		entrypoint,
	},
});
