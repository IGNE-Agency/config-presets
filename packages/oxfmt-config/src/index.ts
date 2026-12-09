import type { OxfmtConfig } from "oxfmt";

const config: OxfmtConfig = {
	useTabs: true,
	bracketSameLine: true,
	arrowParens: "avoid",
	printWidth: 80,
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
