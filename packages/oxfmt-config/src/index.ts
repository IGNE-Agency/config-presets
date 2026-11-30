import type { OxfmtConfig } from "oxfmt";

const config: OxfmtConfig = {
	useTabs: true,
	tabWidth: 2,
	semi: true,
	singleQuote: false,
	jsxSingleQuote: false,
	quoteProps: "as-needed",
	bracketSpacing: true,
	bracketSameLine: true,
	arrowParens: "avoid",
	endOfLine: "lf",
	printWidth: 60,
	sortPackageJson: true,
	sortImports: true,
	overrides: [
		{
			files: ["*.md", "*.mdx"],
			options: { proseWrap: "never" },
		},
	],
};

export default config;
