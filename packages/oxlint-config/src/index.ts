import type { OxlintConfig } from "oxlint";

const base = {
	plugins: [
		"react",
		"typescript",
		"oxc",
		"import",
		"promise",
	],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "warn",
	},
	options: { typeAware: true },
	rules: {
		curly: "error",
		"func-style": ["error", "expression"],
		"no-console": "error",
		"no-restricted-globals": [
			"error",
			{
				name: "Temporal",
				message:
					'Import { Temporal } from "temporal-polyfill".',
			},
		],
		"typescript/consistent-type-definitions": [
			"error",
			"type",
		],
		"typescript/no-explicit-any": "error",
		"typescript/consistent-type-assertions": [
			"error",
			{ assertionStyle: "never" },
		],
		"typescript/no-non-null-assertion": "error",
		"typescript/ban-ts-comment": "error",
		"typescript/switch-exhaustiveness-check": "error",
		"typescript/no-floating-promises": "error",
		"typescript/no-unnecessary-condition": "error",
		"react/rules-of-hooks": "error",
		"react/exhaustive-deps": "off",
		"react/jsx-no-constructed-context-values": "off",
		"react/react-in-jsx-scope": "off",
		"react/error-boundaries": "error",
		"react/globals": "error",
		"react/immutability": "error",
		"react/incompatible-library": "error",
		"react/memo-dependencies": "error",
		"react/preserve-manual-memoization": "error",
		"react/purity": "error",
		"react/refs": "error",
		"react/set-state-in-effect": "error",
		"react/set-state-in-render": "error",
		"react/static-components": "error",
		"react/todo": "error",
		"react/unsupported-syntax": "error",
		"react/use-memo": "error",
		"react/void-use-memo": "error",
		"import/namespace": "off",
		"import/no-duplicates": [
			"error",
			{ preferInline: true },
		],
		"immutable/require-readonly": "error",
	},
	jsPlugins: [
		{
			name: "immutable",
			specifier: import.meta
				.resolve("./immutable-plugin.mjs"),
		},
	],
} satisfies OxlintConfig;

export const web: OxlintConfig = {
	...base,
	rules: {
		...base.rules,
		"import/no-unassigned-import": [
			"error",
			{ allow: ["**/*.css", "**/*.scss"] },
		],
		"compat/compat": "error",
	},
	jsPlugins: [
		...base.jsPlugins,
		{
			name: "compat",
			specifier: import.meta
				.resolve("eslint-plugin-compat"),
		},
	],
};

export const native: OxlintConfig = {
	...base,
	rules: {
		...base.rules,
		"import/no-unassigned-import": "off",
	},
};
