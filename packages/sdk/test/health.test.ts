import { afterEach, expect, test, vi } from "vitest";
import { SdkClient } from "../src/index.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

test("health returns daemon status", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ status: "ok" }), {
        status: 200,
      }),
    ),
  );

  const client = new SdkClient("http://127.0.0.1:3000");
  const result = await client.health();

  expect(result.status).toBe("ok");
});
