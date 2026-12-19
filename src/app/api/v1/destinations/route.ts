import { listDestinations, paginate, parseLocale, parsePagination } from "@/lib/public-api";
import { publicApiJson, publicApiOptions } from "@/lib/public-api-http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return publicApiOptions();
}

/** GET /api/v1/destinations?lang=fi|en|es|de&region=&tag=&q=&page=&per_page= */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const locale = parseLocale(params.get("lang"));
  const { page, perPage } = parsePagination(params);
  const items = listDestinations(locale, {
    region: params.get("region") ?? undefined,
    tag: params.get("tag") ?? undefined,
    q: params.get("q") ?? undefined,
  });
  return publicApiJson(request, { lang: locale, ...paginate(items, page, perPage) });
}
