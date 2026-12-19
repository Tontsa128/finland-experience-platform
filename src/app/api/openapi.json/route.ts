import { siteUrl } from "@/lib/seo";
import { publicApiJson, publicApiOptions } from "@/lib/public-api-http";

export const dynamic = "force-dynamic";

export function OPTIONS() {
  return publicApiOptions();
}

const langParam = {
  name: "lang",
  in: "query",
  required: false,
  schema: { type: "string", enum: ["fi", "en", "es", "de"], default: "en" },
  description: "Response language. Untranslated content falls back to English.",
};
const pageParams = [
  { name: "page", in: "query", required: false, schema: { type: "integer", minimum: 1, default: 1 } },
  { name: "per_page", in: "query", required: false, schema: { type: "integer", minimum: 1, maximum: 100, default: 24 } },
];
const okResponse = {
  description: "Paginated results",
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: {
          lang: { type: "string" },
          data: { type: "array", items: { type: "object" } },
          pagination: {
            type: "object",
            properties: {
              page: { type: "integer" },
              per_page: { type: "integer" },
              total: { type: "integer" },
              total_pages: { type: "integer" },
            },
          },
        },
      },
    },
  },
};

/** GET /api/openapi.json — OpenAPI 3.1 description of the public read-only API. */
export function GET(request: Request) {
  return publicApiJson(request, {
    openapi: "3.1.0",
    info: {
      title: "Finland Experience Public API",
      version: "1.0.0",
      description:
        "Read-only access to published destinations, local service providers and search for Salo, Mathildedal, Teijo, Särkisalo and Kimitoön (Kemiönsaari), Finland. Bookings are made directly with each provider; this API contains no contact details and takes no bookings.",
    },
    servers: [{ url: siteUrl }],
    paths: {
      "/api/v1/destinations": {
        get: {
          summary: "List destinations",
          parameters: [
            langParam,
            { name: "region", in: "query", required: false, schema: { type: "string" } },
            { name: "tag", in: "query", required: false, schema: { type: "string" } },
            { name: "q", in: "query", required: false, schema: { type: "string" } },
            ...pageParams,
          ],
          responses: { "200": okResponse },
        },
      },
      "/api/v1/providers": {
        get: {
          summary: "List local service providers",
          parameters: [
            langParam,
            { name: "region", in: "query", required: false, schema: { type: "string" }, description: "e.g. Salo or Kemiönsaari" },
            { name: "category", in: "query", required: false, schema: { type: "string" }, description: "e.g. majoitus, ruoka, sauna, stay, food, experience" },
            { name: "q", in: "query", required: false, schema: { type: "string" } },
            ...pageParams,
          ],
          responses: { "200": okResponse },
        },
      },
      "/api/v1/search": {
        get: {
          summary: "Search destinations and providers",
          parameters: [
            { name: "q", in: "query", required: true, schema: { type: "string", maxLength: 120 }, description: "Multilingual, accent-insensitive search term, e.g. sauna" },
            langParam,
            ...pageParams,
          ],
          responses: {
            "200": okResponse,
            "400": { description: "Missing query parameter q" },
            "429": { description: "Rate limited (120 requests/minute/IP)" },
          },
        },
      },
    },
  });
}
