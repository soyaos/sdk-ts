# Changelog

All notable changes to `@soyaos/sdk` will be documented in this file.

The format is based on [Keep a Changelog v1.1.0](https://keepachangelog.com/en/1.1.0/),
and this package adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0-alpha.0.2] — 2026-08-12

### Fixed

- Published the packed SDK tarball through npm Trusted Publishing using an
  explicit local path, preventing npm from parsing it as a GitHub shorthand.

## [0.1.0-alpha.0.1] — 2026-08-11

### Changed

- Migrated npm releases to GitHub Actions Trusted Publishing with OIDC.
- Added a frozen Bun lockfile, public-surface tests, and the packaged logo.
- Documented trunk-based development in `AGENTS.md`.

## [0.1.0-alpha.0] — 2026-08-11

### Added

- Initial TypeScript SDK scaffold for SoyaOS, published to npm as
  `@soyaos/sdk`. Dual ESM + CJS output via `tsup`, with `.d.ts` types.
- `SoyaOSClient` (in `src/openai-compat.ts`) — thin typed wrapper over
  any OpenAI-compatible base URL, exposing `client.chat.completions.create`.
  Stubbed; throws `NotImplementedError` until alpha.1.
- `ControlClient` (in `src/control.ts`) — control-plane client targeting
  the Studio / Developer Portal RPCs (`agents.list`, `auth.keys.create`,
  `scopes.subscribe`). Stubbed for alpha.0.
- Zero runtime dependencies — the SDK relies on the platform `fetch`
  and is safe to use from Node 20+, Bun, Deno and browsers.

[Unreleased]: https://github.com/soyaos/sdk-ts/compare/v0.1.0-alpha.0.2...HEAD
[0.1.0-alpha.0.2]: https://github.com/soyaos/sdk-ts/compare/v0.1.0-alpha.0.1...v0.1.0-alpha.0.2
[0.1.0-alpha.0.1]: https://github.com/soyaos/sdk-ts/compare/v0.1.0-alpha.0...v0.1.0-alpha.0.1
[0.1.0-alpha.0]: https://github.com/soyaos/sdk-ts/releases/tag/v0.1.0-alpha.0
