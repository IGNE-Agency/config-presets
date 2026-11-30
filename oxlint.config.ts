import { defineConfig } from "oxlint";

import { native } from "./packages/oxlint-config/src/index.ts";

export default defineConfig({
	...native,
	ignorePatterns: [
		"**/dist",
		"packages/oxlint-config/test/fixture",
	],
});
