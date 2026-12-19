import { paginate, parseLocale, parsePagination, searchAll } from "@/lib/public-api";
import { publicApiError, publicApiJson, publicApiOptions } from "@/lib/public-api-http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return publicApiOptions();
}

/** GET /api/v1/search?q=sauna&lang=fi|en|es|de&page=&per_page= */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const q = (params.get("q") ?? "").trim().slice(0, 120);
  if (!q) {
    return publicApiError(request, 400, "missing_query", "Query parameter 'q' is required.");
  }
  const locale = parseLocale(params.get("lang"));
  const { page, perPage } = parsePagination(params);
  const items = searchAll(locale, q);
  return publicApiJson(request, { lang: locale, query: q, ...paginate(items, page, perPage) });
}
