import type { Locale } from "@/types";

// Activity names are stored in English in the catalogue; cards show them in
// the page language.
const titles: Record<string, { fi: string; es: string; de: string }> = {
  "Teijo National Park hiking": { fi: "Vaellus Teijon kansallispuistossa", es: "Senderismo en el Parque Nacional de Teijo", de: "Wandern im Nationalpark Teijo" },
  "kayaking & SUP on Lake Matildanjärvi": { fi: "Melonta ja SUP Matildanjärvellä", es: "Kayak y SUP en el lago Matildanjärvi", de: "Kajak & SUP auf dem Matildanjärvi" },
  "cycling & mountain biking": { fi: "Pyöräily ja maastopyöräily", es: "Ciclismo y bicicleta de montaña", de: "Radfahren & Mountainbiking" },
  "summer theatre": { fi: "Kesäteatteri", es: "Teatro de verano", de: "Sommertheater" },
  "local cafés, brewery & boutiques": { fi: "Paikalliset kahvilat, panimo ja putiikit", es: "Cafés locales, cervecería y boutiques", de: "Lokale Cafés, Brauerei & Boutiquen" },
  "smoke sauna and lake swimming": { fi: "Savusauna ja järviuinti", es: "Sauna de humo y baño en el lago", de: "Rauchsauna und Schwimmen im See" },
  "Moominworld": { fi: "Muumimaailma", es: "Muumimaailma (Mundo Moomin)", de: "Muumimaailma (Muminwelt)" },
  "Viking Island day trip": { fi: "Päiväretki Viikinkisaarelle", es: "Excursión a la isla vikinga", de: "Tagesausflug zur Wikingerinsel" },
  "kayaking & boating": { fi: "Melonta ja veneily", es: "Kayak y navegación", de: "Kajak & Bootfahren" },
  "old town walks": { fi: "Kävelyt vanhassakaupungissa", es: "Paseos por el casco antiguo", de: "Spaziergänge durch die Altstadt" },
  "cycling": { fi: "Pyöräily", es: "Ciclismo", de: "Radfahren" },
  "beach and harbour evenings": { fi: "Ranta- ja satamaillat", es: "Tardes de playa y puerto", de: "Strand- und Hafenabende" },
  "island cycling": { fi: "Saaristopyöräily", es: "Ciclismo entre islas", de: "Radfahren auf den Inseln" },
  "kayaking": { fi: "Melonta", es: "Kayak", de: "Kajakfahren" },
  "sea swimming": { fi: "Meriuinti", es: "Baño en el mar", de: "Schwimmen im Meer" },
  "Kastelholm & Bomarsund": { fi: "Kastelholm ja Bomarsund", es: "Kastelholm y Bomarsund", de: "Kastelholm & Bomarsund" },
  "local food": { fi: "Paikallinen ruoka", es: "Gastronomía local", de: "Lokale Küche" },
  "sunset by the harbour": { fi: "Auringonlasku satamassa", es: "Atardecer en el puerto", de: "Sonnenuntergang am Hafen" },
  "beaches": { fi: "Hiekkarannat", es: "Playas de arena", de: "Sandstrände" },
  "sailing": { fi: "Purjehdus", es: "Vela", de: "Segeln" },
  "nature trails": { fi: "Luontopolut", es: "Senderos naturales", de: "Naturpfade" },
  "harbour cafés": { fi: "Satamakahvilat", es: "Cafés del puerto", de: "Hafencafés" },
  "day trips along the coast": { fi: "Päiväretket rannikolla", es: "Excursiones por la costa", de: "Tagesausflüge entlang der Küste" },
  "Rosala Viking Centre": { fi: "Rosalan Viikinkikeskus", es: "Centro Vikingo de Rosala", de: "Wikingerzentrum Rosala" },
  "Viking village and exhibitions": { fi: "Viikinkikylä ja näyttelyt", es: "Pueblo vikingo y exposiciones", de: "Wikingerdorf und Ausstellungen" },
  "sea and archipelago scenery": { fi: "Meri- ja saaristomaisemat", es: "Paisajes de mar y archipiélago", de: "Meer- und Schärenlandschaften" },
  "Bengtskär day-trip connections": { fi: "Päiväretket Bengtskärille", es: "Excursiones a Bengtskär", de: "Tagesausflüge nach Bengtskär" },
  "Old Porvoo walks": { fi: "Kävelyt Vanhassa Porvoossa", es: "Paseos por el Porvoo antiguo", de: "Spaziergänge durch Alt-Porvoo" },
  "Porvoo Cathedral": { fi: "Porvoon tuomiokirkko", es: "Catedral de Porvoo", de: "Dom von Porvoo" },
  "cafés and restaurants": { fi: "Kahvilat ja ravintolat", es: "Cafés y restaurantes", de: "Cafés und Restaurants" },
  "design and boutiques": { fi: "Design ja putiikit", es: "Diseño y boutiques", de: "Design und Boutiquen" },
  "National Urban Park": { fi: "Kansallinen kaupunkipuisto", es: "Parque urbano nacional", de: "Nationaler Stadtpark" },
  "archipelago outings": { fi: "Saaristoretket", es: "Excursiones al archipiélago", de: "Ausflüge in die Schären" },
  "Kotka seaside parks": { fi: "Kotkan merenrantapuistot", es: "Parques costeros de Kotka", de: "Küstenparks von Kotka" },
  "Hamina old town": { fi: "Haminan vanhakaupunki", es: "Casco antiguo de Hamina", de: "Altstadt von Hamina" },
  "Loviisa day trip": { fi: "Päiväretki Loviisaan", es: "Excursión a Loviisa", de: "Tagesausflug nach Loviisa" },
  "local markets and cafés": { fi: "Paikalliset torit ja kahvilat", es: "Mercados y cafés locales", de: "Lokale Märkte und Cafés" },
  "Turku Castle": { fi: "Turun linna", es: "Castillo de Turku", de: "Burg Turku" },
  "Aura River": { fi: "Aurajoki", es: "Río Aura", de: "Fluss Aura" },
  "archipelago cycling": { fi: "Saaristopyöräily", es: "Ciclismo por el archipiélago", de: "Radfahren in den Schären" },
  "boat trips": { fi: "Veneretket", es: "Excursiones en barco", de: "Bootstouren" },
  "museums & markets": { fi: "Museot ja torit", es: "Museos y mercados", de: "Museen & Märkte" },
  "Dalsbruk harbour and historic ironworks": { fi: "Taalintehtaan satama ja historiallinen ruukki", es: "Puerto e histórica herrería de Dalsbruk", de: "Hafen und historisches Hüttenwerk Dalsbruk" },
  "Kasnäs and ferry connections": { fi: "Kasnäs ja lauttayhteydet", es: "Kasnäs y conexiones de ferri", de: "Kasnäs und Fährverbindungen" },
  "Bengtskär lighthouse trips": { fi: "Retket Bengtskärin majakalle", es: "Excursiones al faro de Bengtskär", de: "Ausflüge zum Leuchtturm Bengtskär" },
  "Sagalund open-air museum": { fi: "Sagalundin ulkomuseo", es: "Museo al aire libre de Sagalund", de: "Freilichtmuseum Sagalund" },
  "local cafés, shops and seasonal markets": { fi: "Paikalliset kahvilat, kaupat ja kausitorit", es: "Cafés, tiendas y mercados de temporada", de: "Lokale Cafés, Läden und Saisonmärkte" },
};

export function activityTitle(activity: string, locale: Locale): string {
  if (locale === "en") return activity;
  return titles[activity]?.[locale] ?? activity;
}
