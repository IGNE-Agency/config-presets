# @igne-agency/tsconfig

IGNE's TypeScript configs. Both share one strict base: `strict`, `noUncheckedIndexedAccess`, `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch` and `verbatimModuleSyntax`.

- `@igne-agency/tsconfig/web` for React web apps and libraries built by a bundler: DOM types, `module: "preserve"`, `moduleResolution: "bundler"`, `jsx: "react-jsx"`.
- `@igne-agency/tsconfig/native` for React Native: extends `expo/tsconfig.base` and `@react-native/typescript-config`, which the project already installs, with the base on top.

```sh
bun add -d @igne-agency/tsconfig
```

```json
{
	"extends": "@igne-agency/tsconfig/web",
	"compilerOptions": {
		"types": ["vite/client"]
	},
	"include": ["src"]
}
```

Keep `include`, `exclude`, `paths`, `types`, `references`, `outDir` and `rootDir` in the project: TypeScript resolves paths relative to the config that sets them.
