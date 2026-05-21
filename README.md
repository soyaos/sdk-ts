<p align="center">
  <img src="assets/logo.png" alt="SoyaOS" width="120" height="120" />
</p>

# @soyaos/sdk

Official **TypeScript SDK** for [SoyaOS](https://soyaos.ai) — usable from
Node 20+, Bun, Deno and modern browsers. Zero runtime dependencies.

## Install

```bash
npm install @soyaos/sdk
# or
bun add @soyaos/sdk
# or
pnpm add @soyaos/sdk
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
bun add @soyaos/sdk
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
订阅 Scope 事件。`0.1.0-alpha.0` 是签名占位，实际 RPC 调用会在
`0.1.0-alpha.1` 接通。

## Status

`0.1.0-alpha.0` ships **types + signatures only**. Calls throw
`NotImplementedError`. Real RPCs land in `0.1.0-alpha.1` — see
[CHANGELOG.md](./CHANGELOG.md).

## Deploy

Publishing is wired up via `.github/workflows/publish.yml`: creating a
GitHub Release with tag `v<x.y.z>` triggers a CI build + `npm publish`.
The workflow refuses to publish if `package.json#version` disagrees
with the tag, so version bumps are always explicit.

One secret is required on this repo:

| Secret      | Where it goes                                | Notes                                                       |
| ----------- | -------------------------------------------- | ----------------------------------------------------------- |
| `NPM_TOKEN` | Settings → Secrets and variables → Actions   | npm automation token with publish rights on `@soyaos/sdk`.  |

Future enhancement: migrate to npm OIDC trusted publisher (no token).
The workflow already requests `id-token: write` in anticipation.

## License

[MIT](./LICENSE) — © 2026 SoyaOS Contributors.
