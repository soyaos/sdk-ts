/**
 * OpenAI-compatible client.
 *
 * SoyaOS exposes an OpenAI-compatible inference surface — you can point
 * any OpenAI SDK at `https://<your-node>/v1` and it Just Works. This thin
 * wrapper exists for callers who want typed access to the `soya:*`
 * virtual-model metadata (cost, trace id, scope id) without pulling in
 * the full `openai` npm package.
 */

import { NotImplementedError } from "./index.js";

export interface SoyaOSClientOptions {
  /** Base URL of a SoyaOS node, e.g. `https://api.soyaos.ai/v1`. */
  baseUrl: string;
  /** API key issued via the Developer Portal or `soyaos auth keys create`. */
  apiKey: string;
  /** Default request timeout in ms. */
  timeoutMs?: number;
  /** Optional `fetch` override (e.g. for tests). */
  fetch?: typeof globalThis.fetch;
}

export interface ChatMessage {
  role: "system" | "user" | "assistant" | "tool";
  content: string;
  name?: string;
}

export interface ChatCompletionRequest {
  /** A virtual model id like `soya:echo` or `soya:compo`. */
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export interface ChatCompletionResponse {
  id: string;
  model: string;
  created: number;
  choices: Array<{
    index: number;
    message: ChatMessage;
    finish_reason: "stop" | "length" | "tool_calls" | null;
  }>;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
  /** SoyaOS-specific: trace id correlating with the underlying Scope event. */
  soya_trace_id?: string;
}

export class SoyaOSClient {
  readonly chat: {
    completions: {
      create: (
        req: ChatCompletionRequest,
      ) => Promise<ChatCompletionResponse>;
    };
  };

  constructor(private readonly options: SoyaOSClientOptions) {
    if (!options.baseUrl) throw new Error("SoyaOSClient: baseUrl is required");
    if (!options.apiKey) throw new Error("SoyaOSClient: apiKey is required");

    this.chat = {
      completions: {
        create: async (_req: ChatCompletionRequest) => {
          throw new NotImplementedError("SoyaOSClient.chat.completions.create");
        },
      },
    };
  }
}
