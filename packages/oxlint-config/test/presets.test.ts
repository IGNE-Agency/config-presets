import { expect, test } from "bun:test";

const lint = async (preset: "web" | "native", file = "mutable.ts") => {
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
		`${import.meta.dir}/fixture/${file}`,
	]);
	return result.stdout.toString();
};

test.each(["web", "native"] as const)(
	"the %s preset loads its packaged plugins",
	async preset => {
		expect(await lint(preset)).toContain("immutable(require-readonly)");
	},
);

test("the web preset reports accessibility problems as warnings", async () => {
	const { diagnostics } = JSON.parse(await lint("web", "inaccessible.tsx"));
	expect(diagnostics).toContainEqual(
		expect.objectContaining({
			code: "jsx-a11y(alt-text)",
			severity: "warning",
		}),
	);
});
