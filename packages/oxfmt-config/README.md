# @igne-agency/oxfmt-config

IGNE's [oxfmt](https://oxc.rs/docs/guide/usage/formatter) config.

```sh
bun add -d @igne-agency/oxfmt-config oxfmt
```

Replace `.oxfmtrc.json` with `oxfmt.config.ts`:

```ts
import config from "@igne-agency/oxfmt-config";
import { defineConfig } from "oxfmt";

export default defineConfig({
	...config,
	ignorePatterns: ["dist", "*.gen.*"],
});
```
