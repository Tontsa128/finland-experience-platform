import { NextResponse } from "next/server";
import { rateLimit, requestKey } from "@/lib/rate-limit";

/** Shared HTTP behaviour for the public read-only API: CORS, caching, rate limit, JSON errors. */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

export function publicApiOptions() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export function publicApiJson(request: Request, body: unknown, status = 200) {
  const limit = rateLimit(requestKey(request, "public-api"), 120, 60_000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: { code: "rate_limited", message: "Too many requests. Please retry later." } },
      {
        status: 429,
        headers: {
          ...CORS_HEADERS,
          "Retry-After": String(Math.max(1, Math.ceil((limit.resetAt - Date.now()) / 1000))),
          "X-RateLimit-Remaining": "0",
        },
      },
    );
  }
  return NextResponse.json(body, {
    status,
    headers: {
      ...CORS_HEADERS,
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
      // Netlify's durable cache otherwise keys only on the path and would
      // serve one query's response (e.g. ?q=sauna) for every other query.
      "Netlify-Vary": "query",
      "CDN-Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      "X-RateLimit-Limit": "120",
      "X-RateLimit-Remaining": String(limit.remaining),
    },
  });
}

export function publicApiError(request: Request, status: number, code: string, message: string) {
  return publicApiJson(request, { error: { code, message } }, status);
}
