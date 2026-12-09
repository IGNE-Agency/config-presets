# @igne-agency/oxlint-config

## 0.2.1

### Patch Changes

- 3383c42: Internal cleanup with no change in behaviour: the `immutable` plugin is now type-checked TypeScript, and the oxfmt config only lists options that differ from oxfmt's defaults.

## 0.2.0

### Minor Changes

- ef2dd0b: Both presets report more bugs as errors: `eqeqeq`, `prefer-nullish-coalescing`, `only-throw-error`, `return-await`, `no-deprecated`, React Compiler rule suppressions, unused disable directives and more, plus the unicorn plugin's correctness rules. The `web` preset also requires a `type` on buttons and safe `target="_blank"` links.
- 5092c35: The `web` preset now reports test mistakes (`vitest`) as warnings.
