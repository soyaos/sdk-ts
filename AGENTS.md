# Repository Guidelines

## Development workflow

This repository uses trunk-based development.

- Work locally on `main`; do not create or switch to local feature branches.
- Keep commits small and keep `main` synchronized with `origin/main`.
- When review through a pull request is required, push the current `HEAD` to a
  temporary remote branch, merge it promptly, and delete the remote branch.
- Do not keep long-lived remote development branches.

Before delivering changes, run the repository's typecheck, tests, build, and
package dry run. Never commit registry credentials or npm access tokens.
