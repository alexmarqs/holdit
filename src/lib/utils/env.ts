import { env } from "@/env";

/**
 * Values derived from the validated environment. Raw variables come from
 * `@/env` directly. Server-only: `siteUrl` reads server variables, so client
 * components get what they need as props.
 */

function resolveSiteUrl(): string {
  const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = env.NEXT_PUBLIC_APP_URL ?? (vercelHost ? `https://${vercelHost}` : undefined);
  if (!url) return `http://localhost:${env.PORT ?? "3000"}`;

  // Vercel can report the old custom domain for as long as it is attached.
  const { hostname } = new URL(url);
  if (hostname === "holdit.lol" || hostname === "www.holdit.lol") {
    return "https://holdit-lol.vercel.app";
  }
  return url;
}

export const siteUrl = resolveSiteUrl();

export const isProduction = env.NODE_ENV === "production";
