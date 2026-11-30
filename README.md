# config-presets

IGNE's shared tool configs, one package per tool, versioned and released separately:

| Package | Path |
| --- | --- |
| [`@igne-agency/oxlint-config`](packages/oxlint-config) | `packages/oxlint-config` |
| [`@igne-agency/oxfmt-config`](packages/oxfmt-config) | `packages/oxfmt-config` |
| [`@igne-agency/tsconfig`](packages/tsconfig) | `packages/tsconfig` |

The repo lints and formats itself with its own configs, from source.

```sh
bun i
bun run check   # Type-check, lint and format check
bun run fix     # Lint fixes and formatting
bun run test    # Build every package and run its tests
```

## Release

Bump `version` in the package's `package.json` and merge. Then push a tag named after the package and that version:

```sh
git tag oxlint-config@0.2.0 && git push origin oxlint-config@0.2.0
```

The release workflow publishes that package to npm.
