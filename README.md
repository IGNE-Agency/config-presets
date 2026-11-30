# config-presets

IGNE's shared tool configs, one package per tool, versioned and released separately:

| Package | Path |
| --- | --- |
| [`@igne-agency/oxlint-config`](packages/oxlint-config) | `packages/oxlint-config` |
| [`@igne-agency/oxfmt-config`](packages/oxfmt-config) | `packages/oxfmt-config` |
| [`@igne-agency/tsconfig`](packages/tsconfig) | `packages/tsconfig` |

The Renovate preset is [`default.json`](default.json), read straight from GitHub rather than npm.

The repo lints and formats itself with its own configs, from source.

```sh
bun i
bun run check   # Type-check, lint and format check
bun run fix     # Lint fixes and formatting
bun run test    # Build every package and run its tests
```

## Renovate

Projects extend the preset in their `renovate.json`:

```json
{
	"$schema": "https://docs.renovatebot.com/renovate-schema.json",
	"extends": ["github>IGNE-Agency/config-presets"]
}
```

It builds on `config:recommended`: dependencies are pinned to exact versions (peer dependencies keep their ranges), GitHub Actions are pinned to a commit, updates come in once a week (Monday before 04:00, Amsterdam time), and a release must be 3 days old before Renovate proposes it. The IGNE config presets, the oxc tools, TanStack and the Expo SDK each come as one pull request. Security fixes skip the schedule.

## Release

Every pull request that changes a package adds a changeset (`bunx changeset`); see [.changeset/README.md](.changeset/README.md). On merge, the release workflow opens a "chore: version packages" pull request with the bumped versions and changelogs. Merging that pull request publishes the changed packages to npm.
