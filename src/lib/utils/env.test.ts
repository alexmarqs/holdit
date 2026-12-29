import { afterEach, describe, expect, it, vi } from "vitest";

describe("siteUrl", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it.each([
    ["https://holdit.lol/", "holdit-lol.vercel.app", "https://holdit-lol.vercel.app"],
    ["https://www.holdit.lol", undefined, "https://holdit-lol.vercel.app"],
    [undefined, "holdit.lol", "https://holdit-lol.vercel.app"],
    [undefined, "holdit-lol.vercel.app", "https://holdit-lol.vercel.app"],
    ["https://example.com/", "holdit.lol", "https://example.com"],
    [undefined, "example.vercel.app", "https://example.vercel.app"],
    [undefined, undefined, "http://localhost:3001"],
  ])("resolves app URL %s and Vercel host %s", async (appUrl, vercelHost, expected) => {
    vi.stubEnv("NEXT_PUBLIC_APP_URL", appUrl);
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", vercelHost);
    vi.stubEnv("PORT", "3001");

    const { siteUrl } = await import("./env");
    expect(siteUrl).toBe(expected);
  });
});
