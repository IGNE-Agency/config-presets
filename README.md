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

Every pull request that changes a package adds a changeset (`bunx changeset`); see [.changeset/README.md](.changeset/README.md). On merge, the release workflow opens a "chore: version packages" pull request with the bumped versions and changelogs. Merging that pull request publishes the changed packages to npm.
