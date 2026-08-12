<p align="center">
  <img src="assets/logo.jpg" alt="SoyaOS" width="120" height="120" />
</p>

# @soyaos/sdk

Official **TypeScript SDK** for [SoyaOS](https://soyaos.ai) — usable from
Node 20+, Bun, Deno and modern browsers. Zero runtime dependencies.

## Install

```bash
npm install @soyaos/sdk@0.1.0-alpha.0.2
# or
bun add @soyaos/sdk@0.1.0-alpha.0.2
# or
pnpm add @soyaos/sdk@0.1.0-alpha.0.2
```

## Two clients

```ts
import { SoyaOSClient, ControlClient } from "@soyaos/sdk";

// 1) Talk to soya:* virtual models (OpenAI-compatible surface).
const ai = new SoyaOSClient({
  baseUrl: "https://api.soyaos.ai/v1",
  apiKey: process.env.SOYAOS_API_KEY!,
});

const r = await ai.chat.completions.create({
  model: "soya:echo",
  messages: [{ role: "user", content: "hello" }],
});

// 2) Drive the control plane (Agents, keys, Scope events).
const ctl = new ControlClient({
  baseUrl: "https://api.soyaos.ai",
  apiKey: process.env.SOYAOS_API_KEY!,
});

const agents = await ctl.agents.list();
```

> Because SoyaOS speaks the OpenAI HTTP wire format, you can also use the
> official `openai` npm package directly. This SDK exists for callers who
> want typed access to SoyaOS-specific metadata such as `soya_trace_id`.

## 中文 Quickstart

`@soyaos/sdk` 是 SoyaOS 的官方 TypeScript SDK，30 秒上手：

```bash
bun add @soyaos/sdk@0.1.0-alpha.0.2
```

```ts
import { SoyaOSClient } from "@soyaos/sdk";

const client = new SoyaOSClient({
  baseUrl: "https://api.soyaos.ai/v1",
  apiKey: process.env.SOYAOS_API_KEY!,
});

const resp = await client.chat.completions.create({
  model: "soya:echo",
  messages: [{ role: "user", content: "你好" }],
});

console.log(resp.choices[0]?.message.content);
```

`SoyaOSClient` 对齐 OpenAI 协议；`ControlClient` 用来管理 Agent、Key、
订阅 Scope 事件。`0.1.0-alpha.0.2` 是签名占位，实际 RPC 调用会在
`0.1.0-alpha.1` 接通。

## Status

`0.1.0-alpha.0.2` ships **types + signatures only**. Calls throw
`NotImplementedError`. Real RPCs land in `0.1.0-alpha.1` — see
[CHANGELOG.md](./CHANGELOG.md).

## Deploy

Publishing is wired up via `.github/workflows/publish.yml`: pushing a
Git tag named `v<x.y.z>` triggers a CI build + `npm publish`.
The workflow refuses to publish if `package.json#version` disagrees
with the tag, so version bumps are always explicit.

The npm package trusts GitHub Actions from `soyaos/sdk-ts`, workflow
`publish.yml`, and environment `npm`. Releases authenticate with OIDC, so the
repository stores no long-lived npm publish token. Manual workflow runs build,
test, and inspect the package without publishing it. OIDC permission exists only
inside the tag-gated publish job. Prereleases use immutable version-specific
SHA-256 dist-tags, and stable releases do the same. Repository rules prevent
`v*` release tags from being updated or deleted, while the workflow rechecks the
live tag before OIDC publication. Shared channels such as `latest` are promoted
separately; until then, install an exact version as shown above.

## License

[MIT](./LICENSE) — © 2026 SoyaOS Contributors.
