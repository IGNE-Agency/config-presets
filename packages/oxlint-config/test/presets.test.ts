import { expect, test } from "bun:test";

const lint = async (preset: "web" | "native") => {
	const config = `${import.meta.dir}/fixture/${preset}.config.ts`;
	await Bun.write(
		config,
		`export { ${preset} as default } from "../../dist/index.js";\n`,
	);
	const result = Bun.spawnSync([
		"oxlint",
		"--config",
		config,
		"--format",
		"json",
		`${import.meta.dir}/fixture/mutable.ts`,
	]);
	return result.stdout.toString();
};

test.each(["web", "native"] as const)(
	"the %s preset loads its packaged plugins",
	async preset => {
		expect(await lint(preset)).toContain(
			"immutable(require-readonly)",
		);
	},
);
