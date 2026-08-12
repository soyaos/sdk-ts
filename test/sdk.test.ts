import { describe, expect, test } from "bun:test";

import {
  ControlClient,
  NotImplementedError,
  SoyaOSClient,
  VERSION,
} from "../src/index.js";

describe("public SDK surface", () => {
  test("exports the package version", () => {
    expect(VERSION).toBe("0.1.0-alpha.0.2");
  });

  test("validates required client options", () => {
    expect(
      () => new SoyaOSClient({ baseUrl: "", apiKey: "test-key" }),
    ).toThrow("SoyaOSClient: baseUrl is required");
    expect(
      () => new ControlClient({ baseUrl: "https://api.soyaos.ai", apiKey: "" }),
    ).toThrow("ControlClient: apiKey is required");
  });

  test("reports unimplemented alpha methods consistently", async () => {
    const client = new SoyaOSClient({
      baseUrl: "https://api.soyaos.ai/v1",
      apiKey: "test-key",
    });

    const request = client.chat.completions.create({
      model: "soya:echo",
      messages: [{ role: "user", content: "hello" }],
    });

    await expect(request).rejects.toBeInstanceOf(NotImplementedError);
    await expect(request).rejects.toThrow(VERSION);
  });
});
