# Changesets

Every pull request that changes a package adds a changeset: run `bunx changeset`, pick the packages and the bump, and write one line for the people upgrading. CI fails a pull request that changes a package without one. A change that needs no release (CI, docs, this repo's own tooling) needs no changeset.

Bump by what a project sees after upgrading:

- `patch`: a fix; nothing new is reported.
- `minor`: a new or stricter rule, a changed format option, anything that can turn a clean project red. While a package is on 0.x, projects on `^0.x.y` only pick these up on purpose.
- `major`: from 1.0 on, the same changes as `minor` above.

After merge, the release workflow keeps a "chore: version packages" pull request open with the bumped versions and changelogs. Merging it publishes them to npm.
