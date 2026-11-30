import { defineConfig } from "oxfmt";

import config from "./packages/oxfmt-config/src/index.ts";

export default defineConfig({
	...config,
	ignorePatterns: ["**/dist"],
});
