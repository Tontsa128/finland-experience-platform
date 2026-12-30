import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Compass, Sparkles, Utensils } from "lucide-react";
import { photoLibrary } from "@/lib/photo-library";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { getPageOverride, PageOverride } from "@/components/cms/PageOverride";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const copy = locale === "es"
    ? {
        title: "Turismo rural y cabañas en Finlandia | Finland Experience",
        description: "Descubre cabañas, saunas tradicionales, archipiélago, Teijo, Mathildedal, gastronomía local y experiencias auténticas en el sur de Finlandia.",
      }
    : locale === "en"
      ? {
          title: "Rural Finland, Cottages & Archipelago | Finland Experience",
          description: "Discover private cottages, traditional smoke saunas, the Turku Archipelago, Teijo National Park, Mathildedal and local food in Southern Finland.",
        }
      : locale === "de" ? { title: "Ländliches Finnland, Ferienhäuser & Schären | Finland Experience", description: "Entdecken Sie private Ferienhäuser, traditionelle Rauchsaunen, die Turkuer Schären, den Nationalpark Teijo, Mathildedal und regionale Küche in Südfinnland." } : {
          title: "Maaseutumatkailu, mökit ja saaristo | Finland Experience",
          description: "Löydä mökit, savusaunat, saaristo, Teijo, Mathildedal, lähiruoka ja aidot paikalliset elämykset Etelä-Suomessa.",
        };

  return buildLocalizedMetadata({
    locale,
    title: copy.title,
    description: copy.description,
    path: "rural-finland",
    image: photoLibrary.mathildedalHarbour,
  });
}

export default async function RuralFinlandPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const cmsPage = await getPageOverride(locale, "rural-finland");
  if (cmsPage) return <PageOverride page={cmsPage} locale={locale} />;
  const isEs = locale === "es";
  const isEn = locale === "en";

  const t = isEs
    ? {
        eyebrow: "Turismo rural y cabañas en Finlandia",
        title: "La Finlandia que se vive despacio",
        intro: "Cabañas junto al agua, saunas de humo, islas, bosques, pueblos históricos y comida local. Una guía para viajeros que buscan privacidad, naturaleza y auténtica vida finlandesa.",
        reserve: "Descubre proveedores locales",
        how: "Cómo funciona",
        steps: ["Inspírate y elige la zona", "Visita la web del proveedor", "Reserva y paga directamente con él"],
        events: "Otoño y Navidad 2026",
        eventsText: "Kurpitsaviikot en Salo se celebran del 9 al 18 de octubre de 2026. En Mathildedal, Kummituksia & Kurpitsoita se celebra del 9 al 18 de octubre y los mercados navideños están anunciados para el 21 y 28 de noviembre.",
        ctaEvents: "Ver eventos",
      }
    : isEn
      ? {
          eyebrow: "Rural Finland, cottages & authentic experiences",
          title: "The Finland you experience slowly",
          intro: "Private cottages, smoke saunas, islands, forests, historic villages and local food – for travellers looking for privacy, nature and real Finnish life.",
          reserve: "Discover local providers",
          how: "How it works",
          steps: ["Get inspired and choose an area", "Visit the provider's own website", "Book and pay directly with the provider"],
          events: "Autumn & Christmas 2026",
          eventsText: "Pumpkin Weeks in Salo run from 9–18 October 2026. In Mathildedal, Kummituksia & Kurpitsoita runs 9–18 October, and Christmas Markets are scheduled for 21 and 28 November.",
          ctaEvents: "See events",
        }
      : locale === "de" ? { eyebrow: "Ländliches Finnland, Ferienhäuser & authentische Erlebnisse", title: "Das Finnland, das man langsam erlebt", intro: "Private Ferienhäuser, Rauchsaunen, Inseln, Wälder, historische Dörfer und regionale Küche – für Reisende, die Privatsphäre, Natur und echtes finnisches Leben suchen.", reserve: "Lokale Anbieter entdecken", how: "So funktioniert es", steps: ["Inspiration sammeln und Region wählen", "Die eigene Website des Anbieters besuchen", "Direkt beim Anbieter buchen und bezahlen"], events: "Herbst & Weihnachten 2026", eventsText: "Die Kürbiswochen in Salo finden vom 9.–18. Oktober 2026 statt. In Mathildedal läuft Kummituksia & Kurpitsoita vom 9.–18. Oktober, und die Weihnachtsmärkte sind für den 21. und 28. November angekündigt.", ctaEvents: "Veranstaltungen ansehen" } : {
          eyebrow: "Maaseutumatkailu, mökit ja aidot elämykset",
          title: "Suomi, jonka kokee hitaasti",
          intro: "Oma mökki veden äärellä, savusauna, saaristo, metsät, historialliset ruukkikylät ja lähiruoka – matkalle, jossa yksityisyys ja paikallinen elämä ovat osa ylellisyyttä.",
          reserve: "Löydä paikalliset palveluntarjoajat",
          how: "Näin sivusto toimii",
          steps: ["Inspiroidu ja valitse alue", "Siirry palveluntarjoajan omalle sivulle", "Varaa ja maksa suoraan palveluntarjoajalle"],
          events: "Syksy ja joulu 2026",
          eventsText: "Salon Kurpitsaviikot järjestetään 9.–18.10.2026. Mathildedalin Kummituksia & Kurpitsoita -tapahtuma järjestetään 9.–18.10., ja joulumarkkinat on ilmoitettu 21. ja 28.11.",
          ctaEvents: "Katso tapahtumat",
        };

  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: t.title,
    description: t.intro,
    touristType: isEs ? "Spanish travellers" : locale === "de" ? "Deutschsprachige Reisende" : "International slow travellers",
  };

  const providers = [
    { name: "Herrankukkaro", place: "Rymättylä · Naantali", image: photoLibrary.herrankukkaroSauna, href: "https://www.herrankukkaro.fi/", text: isEs ? "Sauna de humo, alojamiento y mar." : isEn ? "Smoke sauna, accommodation and sea." : locale === "de" ? "Rauchsauna, Unterkunft und Meer." : "Savusauna, majoitus ja meri." },
    { name: "Storfinnhova Gård", place: "Kemiönsaari", image: photoLibrary.storfinnhova, href: "https://www.storfinnhova.com/", text: isEs ? "Sauna subterránea de granito y glamping." : isEn ? "Underground granite smoke sauna and glamping." : locale === "de" ? "Unterirdische Rauchsauna aus Granit und Glamping." : "Maanalainen graniittisavusauna ja glamping." },
    { name: "Björkholm", place: "Parainen", image: photoLibrary.bjorkholm, href: "https://bjorkholm.johku.com/", text: isEs ? "Cabañas con sauna, barcos y kayak." : isEn ? "Sauna cottages, boats and kayaking." : locale === "de" ? "Sauna-Ferienhäuser, Boote und Kajakfahren." : "Saunamökit, veneet ja melonta." },
    { name: "Natura Viva", place: "Teijo · Mathildedal", image: photoLibrary.naturaVivaTeijo, href: "https://naturaviva.fi/en_US/forest-hut-matildanjarvi/teijo-rental-shop", text: isEs ? "Kayak, canoa, SUP y bicicleta." : isEn ? "Kayak, canoe, SUP and cycling." : locale === "de" ? "Kajak, Kanu, SUP und Radfahren." : "Kajakki, kanootti, SUP ja pyöräily." },
    { name: "TuuSeikkailee", place: "Oripää · Auranmaa", href: "https://tuuseikkailee.fi/", text: isEs ? "Fatbike eléctrico, canoas y aventuras en la naturaleza de Oripää." : isEn ? "E-fatbikes, canoes and outdoor adventures around Oripää." : locale === "de" ? "E-Fatbikes, Kanus und Outdoor-Erlebnisse rund um Oripää." : "Sähköfatbiket, kanootit ja luontoelämykset Oripään maisemissa." },
  ];

  const pillars = [
    {
      Icon: Sparkles,
      title: isEs ? "Sauna tradicional y bienestar" : isEn ? "Traditional sauna & wellbeing" : locale === "de" ? "Traditionelle Sauna & Wohlbefinden" : "Savusauna ja hyvinvointi",
      text: isEs ? "Saunas de humo, agua y descanso." : isEn ? "Smoke sauna, water and a slower rhythm." : locale === "de" ? "Rauchsauna, Wasser und ein langsamerer Rhythmus." : "Savusauna, vesi ja rauhallinen suomalainen rytmi.",
    },
    {
      Icon: Compass,
      title: isEs ? "Naturaleza, kayak y bicicleta" : isEn ? "Nature, kayaking & cycling" : locale === "de" ? "Natur, Kajakfahren & Radfahren" : "Luonto, melonta ja pyöräily",
      text: isEs ? "Teijo, islas, senderos, kayak y bicicleta." : isEn ? "Teijo, islands, trails, kayaking and cycling." : locale === "de" ? "Teijo, Inseln, Wege, Kajakfahren und Radfahren." : "Teijo, saaret, reitit, melonta ja pyöräily.",
    },
    {
      Icon: Utensils,
      title: isEs ? "Gastronomía local y temporada" : isEn ? "Local food & seasonal life" : locale === "de" ? "Regionale Küche & Leben im Jahreslauf" : "Lähiruoka ja vuodenaika",
      text: isEs ? "Pescado, pan de archipiélago, bayas y pequeños productores." : isEn ? "Fish, archipelago bread, berries and small local producers." : locale === "de" ? "Fisch, Schärenbrot, Beeren und kleine lokale Erzeuger." : "Kala, saaristolaisleipä, marjat ja pienet paikalliset tuottajat.",
    },
  ];

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-brand-950 py-24 text-white sm:py-32">
        <Image src={photoLibrary.mathildedalHarbour} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950 via-brand-950/75 to-brand-950/20" />
        <div className="container-narrow relative">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-gold-300">{t.eyebrow}</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[.95] sm:text-7xl">{t.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">{t.intro}</p>
          <Link href={"/" + locale + "/destinations"} className="btn-gold mt-8 inline-flex">{t.reserve} <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="container-narrow py-16 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {pillars.map(({ Icon, title, text }) => (
            <article key={title} className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-7">
              <Icon className="h-7 w-7 text-brand-700" />
              <h2 className="mt-6 font-display text-2xl font-bold text-brand-950">{title}</h2>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-50 py-16 sm:py-24">
        <div className="container-narrow grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{t.how}</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-brand-950">{t.reserve}</h2>
            <div className="mt-7 space-y-4">
              {t.steps.map((step) => <div key={step} className="flex gap-3 rounded-2xl bg-white p-4 shadow-soft"><Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" /><span className="text-sm font-semibold text-slate-700">{step}</span></div>)}
            </div>
          </div>
          <div className="relative min-h-[380px] overflow-hidden rounded-[2rem]"><Image src={photoLibrary.turkuArchipelagoHouse} alt="" fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-7 text-white"><p className="text-xs font-bold uppercase tracking-[.2em] text-gold-300">{isEs ? "Archipiélago de Turku" : isEn ? "Turku Archipelago" : locale === "de" ? "Turkuer Schären" : "Turun saaristo"}</p><p className="mt-2 max-w-xl font-display text-3xl font-bold">{isEs ? "El archipiélago forma parte de la experiencia." : isEn ? "The archipelago is part of the experience." : locale === "de" ? "Die Schären gehören zum Erlebnis dazu." : "Saaristo on osa kokemusta."}</p></div></div>
        </div>
      </section>

      <section className="container-narrow py-16 sm:py-24">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{isEs ? "Proveedores locales" : isEn ? "Local providers" : locale === "de" ? "Lokale Anbieter" : "Paikalliset palveluntarjoajat"}</p>
        <h2 className="mt-3 font-display text-4xl font-bold text-brand-950 sm:text-5xl">{isEs ? "De la inspiración al proveedor local" : isEn ? "From inspiration to the local provider" : locale === "de" ? "Von der Inspiration zum lokalen Anbieter" : "Inspiraatiosta suoraan palveluntarjoajalle"}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-5">
          {providers.map((provider) => <article key={provider.name} className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-soft">{provider.image ? <div className="relative aspect-[4/3]"><Image src={provider.image} alt={provider.name} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" /></div> : <div className="flex aspect-[4/3] items-center justify-center bg-brand-950 p-6 text-center text-white"><Compass className="h-10 w-10 text-gold-300" /></div>}<div className="p-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-terracotta">{provider.place}</p><h3 className="mt-2 font-display text-xl font-bold text-brand-950">{provider.name}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{provider.text}</p><a href={provider.href} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{isEs ? "Ir al proveedor" : isEn ? "Visit provider" : locale === "de" ? "Zum Anbieter" : "Siirry palveluntarjoajalle"} <ArrowUpRight className="h-4 w-4" /></a></div></article>)}
        </div>
      </section>

      <section className="bg-brand-950 py-16 text-white sm:py-24">
        <div className="container-narrow grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-gold-300">{t.events}</p><h2 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{t.events}</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">{t.eventsText}</p><Link href={"/" + locale + "/events"} className="btn-gold mt-7 inline-flex">{t.ctaEvents} <ArrowUpRight className="h-4 w-4" /></Link></div>
          <Image src={photoLibrary.mathildedalChristmas} alt="" width={1200} height={800} className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
        </div>
      </section>

      <section className="container-narrow py-14 text-sm leading-7 text-slate-600 sm:py-20">
        <p>{isEs ? "cabañas exclusivas con sauna en Finlandia · alquiler de cabañas junto al lago · casas tradicionales del archipiélago finlandés · sauna de humo tradicional · retiro de bienestar y naturaleza · kayak en el Parque Nacional de Teijo · ciclismo por el archipiélago · gastronomía local · eventos de otoño y Navidad" : isEn ? "Private cottages with sauna · lakeside accommodation · traditional archipelago cabins · smoke sauna · nature retreats · Teijo kayaking · archipelago cycling · local food · seasonal events" : locale === "de" ? "Private Ferienhäuser mit Sauna · Unterkünfte am See · traditionelle Schärenhütten · Rauchsauna · Natur-Retreats · Kajakfahren in Teijo · Radfahren in den Schären · regionale Küche · Veranstaltungen im Jahreslauf" : "Saunamökit · järvi- ja merenrantamajoitus · saariston mökit · savusaunat · luontoretket · Teijon melonta · saaristopyöräily · lähiruoka · syksyn ja joulun tapahtumat"}</p>
      </section>
    </div>
  );
}
