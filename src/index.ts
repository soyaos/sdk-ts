/**
 * @soyaos/sdk — official TypeScript SDK for SoyaOS.
 *
 * Two clients live here:
 *
 * - {@link SoyaOSClient} — an OpenAI-compatible inference client. Use it
 *   with any soya:* virtual model exposed by a SoyaOS node.
 * - {@link ControlClient} — a typed control-plane client (Agents, keys,
 *   Scope events).
 *
 * Both clients are stubs in `0.1.0-alpha.0`; methods throw
 * {@link NotImplementedError}.
 */

export {
  SoyaOSClient,
  type SoyaOSClientOptions,
  type ChatCompletionRequest,
  type ChatCompletionResponse,
} from "./openai-compat.js";

export {
  ControlClient,
  type ControlClientOptions,
} from "./control.js";

export class NotImplementedError extends Error {
  override readonly name = "NotImplementedError";
  constructor(method: string) {
    super(
      `${method} is not implemented in 0.1.0-alpha.0 — see https://github.com/soyaos/sdk-ts for the alpha.1 roadmap.`,
    );
  }
}

export const VERSION = "0.1.0-alpha.0";
