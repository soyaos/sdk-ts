/**
 * Control-plane client.
 *
 * Talks to the same surface exposed by `soyaos serve` (and the Studio
 * web UI): list Agents, manage keys, subscribe to Scope events.
 */

import { NotImplementedError } from "./index.js";

export interface ControlClientOptions {
  /** Base URL of a SoyaOS node, e.g. `https://api.soyaos.ai`. */
  baseUrl: string;
  /** API key with the `control` scope. */
  apiKey: string;
  fetch?: typeof globalThis.fetch;
}

export interface AgentSummary {
  id: string;
  name: string;
  virtualModelId: string;
  edition: "Compo" | "NewsBeam" | "EstateMuse" | "SilentCut" | "Custom";
  status: "ready" | "starting" | "error";
}

export interface ApiKey {
  id: string;
  name: string;
  createdAt: string;
  prefix: string;
  scopes: string[];
}

export class ControlClient {
  readonly agents: {
    list: () => Promise<AgentSummary[]>;
    get: (id: string) => Promise<AgentSummary>;
  };

  readonly auth: {
    keys: {
      list: () => Promise<ApiKey[]>;
      create: (input: {
        name: string;
        scopes: string[];
      }) => Promise<ApiKey & { secret: string }>;
      revoke: (id: string) => Promise<void>;
    };
  };

  constructor(private readonly options: ControlClientOptions) {
    if (!options.baseUrl) throw new Error("ControlClient: baseUrl is required");
    if (!options.apiKey) throw new Error("ControlClient: apiKey is required");

    this.agents = {
      list: async () => {
        throw new NotImplementedError("ControlClient.agents.list");
      },
      get: async (_id: string) => {
        throw new NotImplementedError("ControlClient.agents.get");
      },
    };

    this.auth = {
      keys: {
        list: async () => {
          throw new NotImplementedError("ControlClient.auth.keys.list");
        },
        create: async (_input) => {
          throw new NotImplementedError("ControlClient.auth.keys.create");
        },
        revoke: async (_id: string) => {
          throw new NotImplementedError("ControlClient.auth.keys.revoke");
        },
      },
    };
  }
}
