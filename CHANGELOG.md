# Changelog

All notable changes to `@soyaos/sdk` will be documented in this file.

The format is based on [Keep a Changelog v1.1.0](https://keepachangelog.com/en/1.1.0/),
and this package adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0-alpha.0] — 2026-05-19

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

[Unreleased]: https://github.com/soyaos/sdk-ts/compare/v0.1.0-alpha.0...HEAD
[0.1.0-alpha.0]: https://github.com/soyaos/sdk-ts/releases/tag/v0.1.0-alpha.0
