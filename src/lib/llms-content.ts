import { listDestinations, listProviders } from "@/lib/public-api";
import { siteUrl } from "@/lib/seo";

/**
 * llms.txt / llms-full.txt content for AI search engines and assistants.
 * Facts only: what the site is, where, in which languages, how booking
 * works, and where the machine-readable data lives.
 */

export function llmsTxt(): string {
  return `# Finland Experience

> Multilingual travel guide to Salo, Mathildedal, Teijo, Särkisalo and Kimitoön (Kemiönsaari) in Southwest Finland: destinations, accommodation, saunas, local food, nature, culture and events. Available in Finnish, English, Spanish and German. Visitors book directly with each local provider — Finland Experience does not sell package tours and takes no bookings or payments.

## Key pages
- [Home (English)](${siteUrl}/en): overview, offers, destinations and seasons
- [Etusivu (suomi)](${siteUrl}/fi)
- [Inicio (español)](${siteUrl}/es)
- [Startseite (Deutsch)](${siteUrl}/de)
- [Destinations](${siteUrl}/en/destinations): Salo & Mathildedal, Naantali, Åland and more
- [Kimitoön guide](${siteUrl}/en/kimitoon): accommodation, food, activities, archipelago
- [Mathildedal](${siteUrl}/en/mathildedal): historic ironworks village by the sea
- [Accommodation](${siteUrl}/en/accommodations)
- [Experiences](${siteUrl}/en/experiences)
- [Sauna](${siteUrl}/en/sauna): Finnish sauna experiences
- [FAQ](${siteUrl}/en/faq): how booking, languages and seasons work
- [Search](${siteUrl}/en/search)

## Machine-readable data
- [Public API (OpenAPI)](${siteUrl}/api/openapi.json): read-only JSON API
- [Destinations API](${siteUrl}/api/v1/destinations?lang=en)
- [Providers API](${siteUrl}/api/v1/providers?lang=en)
- [Search API](${siteUrl}/api/v1/search?q=sauna&lang=en)
- [Full content for AI](${siteUrl}/llms-full.txt)
- [Sitemap](${siteUrl}/sitemap.xml)

## Facts
- Region: Southwest Finland — Salo, Perniö, Mathildedal, Teijo, Särkisalo, Kimitoön (Kemiönsaari), plus Naantali, Turku, Hanko, Porvoo and Åland guides.
- Languages: Finnish (fi), English (en), Spanish (es), German (de). URL pattern: ${siteUrl}/{lang}/...
- Booking model: every listing links to the provider's own website or booking page. Prices and availability are confirmed by the provider.
- Best known for: Mathildedal ironworks village, Teijo National Park, Finnish sauna culture, archipelago, cottages, local food, northern lights in winter.
`;
}

export function llmsFullTxt(): string {
  const destinations = listDestinations("en", {});
  const providers = listProviders("en", {});
  const destinationLines = destinations
    .map((d) => `- ${d.name} (${d.region}) — ${d.short_description || d.description} ${d.url}`)
    .join("\n");
  const providerLines = providers
    .map((p) => `- ${p.name} [${p.categories.join(", ")}] ${p.location} — ${p.description} ${p.url} (provider site: ${p.website_url})`)
    .join("\n");
  return `${llmsTxt()}
## All destinations (${destinations.length})
${destinationLines}

## All listed local providers (${providers.length})
${providerLines}
`;
}
