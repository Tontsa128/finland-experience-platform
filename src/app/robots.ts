import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/**
 * Search engines and AI search crawlers are welcome on all public content
 * and on the public read-only API (/api/v1/, OpenAPI, llms.txt), so the
 * site can be found and cited correctly. Admin and internal APIs stay
 * closed. AI training crawlers are allowed on the same public pages:
 * the content is marketing material meant to be discovered, and blocking
 * them would only reduce visibility in AI answers.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "meta-externalagent",
];

const DISALLOW = ["/admin/", "/partner/", "/api/admin/", "/api/account/", "/api/checkout/", "/api/leads/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/api/v1/", "/api/openapi.json", "/llms.txt", "/llms-full.txt"],
        disallow: DISALLOW,
      },
      ...AI_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: ["/", "/api/v1/", "/api/openapi.json", "/llms.txt", "/llms-full.txt"],
        disallow: DISALLOW,
      })),
    ],
    sitemap: siteUrl + "/sitemap.xml",
    host: siteUrl,
  };
}
