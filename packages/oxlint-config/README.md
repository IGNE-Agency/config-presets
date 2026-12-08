# @igne-agency/oxlint-config

IGNE's [oxlint](https://oxc.rs/docs/guide/usage/linter) presets: `web` for React web apps and libraries, `native` for React Native. Both are strict and type-aware, with the React Compiler rules and `immutable/require-readonly`. `web` adds `compat/compat`, checked against `browserslist` in your `package.json`, and allows side-effect imports of `.css` and `.scss` only. It also reports accessibility problems (`jsx-a11y`) and test mistakes such as a forgotten `it.only` (`vitest`), as warnings for now. `native` allows every side-effect import, for polyfills.

The plugins ship with the package, so an app installs only this package and oxlint.

```sh
bun add -d @igne-agency/oxlint-config oxlint oxlint-tsgolint
```

Replace `.oxlintrc.json` with `oxlint.config.ts`:

```ts
import { web } from "@igne-agency/oxlint-config";
import { defineConfig } from "oxlint";

export default defineConfig({
	...web,
	options: { ...web.options, typeCheck: true },
	ignorePatterns: ["dist", "**/*.gen.*"],
	rules: {
		...web.rules,
		// Project rules win over the preset.
	},
});
```

Spread the preset rather than listing it in `extends`: oxlint does not inherit `categories` through `extends`, and adds its default plugins to the preset's. Spread `options` and `rules` too when you set them, or yours replace the preset's.
