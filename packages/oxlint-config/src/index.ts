import type { OxlintConfig } from "oxlint";

// Rules the presets report as warnings while projects adopt them; their
// categories would otherwise report them as errors.
const warn = (plugin: string, rules: readonly string[]) =>
	Object.fromEntries(rules.map(rule => [`${plugin}/${rule}`, "warn" as const]));

const base = {
	plugins: ["react", "typescript", "oxc", "import", "promise", "unicorn"],
	categories: {
		correctness: "error",
		suspicious: "error",
		perf: "warn",
	},
	options: { typeAware: true, reportUnusedDisableDirectives: "deny" },
	rules: {
		curly: "error",
		eqeqeq: ["error", "smart"],
		"array-callback-return": "error",
		"no-constructor-return": "error",
		"no-fallthrough": "error",
		"no-promise-executor-return": "error",
		"no-self-compare": "error",
		"func-style": ["error", "expression"],
		"no-console": "error",
		"no-restricted-globals": [
			"error",
			{
				name: "Temporal",
				message: 'Import { Temporal } from "temporal-polyfill".',
			},
		],
		"typescript/consistent-type-definitions": ["error", "type"],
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
		"typescript/no-deprecated": "error",
		"typescript/only-throw-error": "error",
		"typescript/prefer-nullish-coalescing": "error",
		"typescript/prefer-promise-reject-errors": "error",
		"typescript/return-await": ["error", "error-handling-correctness-only"],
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
		"react/rule-suppression": "error",
		"import/namespace": "off",
		"import/no-duplicates": ["error", { preferInline: true }],
		"immutable/require-readonly": "error",
		...warn("unicorn", [
			"no-array-reverse",
			"no-array-sort",
			"no-invalid-fetch-options",
			"no-invalid-remove-event-listener",
			"no-single-promise-in-promise-methods",
			"no-thenable",
		]),
	},
	jsPlugins: [
		{
			name: "immutable",
			specifier: import.meta.resolve("./immutable-plugin.mjs"),
		},
	],
} satisfies OxlintConfig;

export const web: OxlintConfig = {
	...base,
	plugins: [...base.plugins, "vitest"],
	rules: {
		...base.rules,
		...warn("vitest", [
			"expect-expect",
			"hoisted-apis-on-top",
			"no-commented-out-tests",
			"no-conditional-expect",
			"no-conditional-tests",
			"no-disabled-tests",
			"no-focused-tests",
			"no-standalone-expect",
			"prefer-snapshot-hint",
			"require-awaited-expect-poll",
			"require-local-test-context-for-concurrent-snapshots",
			"require-mock-type-parameters",
			"require-to-throw-message",
			"valid-describe-callback",
			"valid-expect",
			"valid-expect-in-promise",
			"valid-title",
			"warn-todo",
		]),
		"import/no-unassigned-import": [
			"error",
			{ allow: ["**/*.css", "**/*.scss"] },
		],
		"compat/compat": "error",
		"react/button-has-type": "error",
		"react/jsx-no-target-blank": "error",
	},
	jsPlugins: [
		...base.jsPlugins,
		{
			name: "compat",
			specifier: import.meta.resolve("eslint-plugin-compat"),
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
