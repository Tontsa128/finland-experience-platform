import type { Metadata } from "next";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const safeLocale: Locale = locale === "es" ? "es" : locale === "en" ? "en" : locale === "de" ? "de" : "fi";
  return buildLocalizedMetadata({
    locale: safeLocale,
    title: safeLocale === "es" ? "Privacidad | Finland Experience" : safeLocale === "en" ? "Privacy | Finland Experience" : safeLocale === "de" ? "Datenschutz | Finland Experience" : "Tietosuoja | Finland Experience",
    description: safeLocale === "es" ? "Resumen de privacidad de Finland Experience." : safeLocale === "en" ? "Finland Experience privacy overview." : safeLocale === "de" ? "Datenschutzübersicht von Finland Experience." : "Finland Experience -sivuston tietosuojan yhteenveto.",
    path: "privacy",
  });
}

const copy = {
  fi: {
    eyebrow: "Finland Experience",
    title: "Tietosuoja",
    intro: "Tämä sivu kuvaa Finland Experience -sivuston keskeiset tietojen käsittelytavat. Rekisterinpitäjä on tmi Tonin autopalvelu (Toni Jukka), Salo. Tietosuoja-asioissa voit ottaa yhteyttä sivuston yhteydenottolomakkeella.",
    dataTitle: "Mitä tietoja palvelu voi käsitellä?",
    data: "Yhteydenottolomakkeella annettuja tietoja, kuten nimeä, sähköpostiosoitetta ja viestiä voidaan käsitellä yhteydenoton hoitamista varten. Matkasuunnittelun ja concierge-palvelun lomakkeilla voidaan lisäksi käsitellä esimerkiksi matkan pituutta, henkilömäärää, budjettia, kiinnostuksen kohteita ja matkatoivetta.",
    aiTitle: "AI-palvelut",
    ai: "Matka-avustaja ja käännöstoiminnot käyttävät ulkoista AI-palvelua silloin, kun toiminto on ympäristömuuttujilla otettu käyttöön. Henkilötietoja ei pitäisi syöttää AI-kenttiin, ellei sitä ole erikseen tarkoitettu kyseisen toiminnon käyttöön.",
    cookiesTitle: "Evästeet",
    cookies: "Sivusto käyttää välttämätöntä asetusevästettä, jolla muistetaan evästevalintasi. Jos hyväksyt kävijämittauksen evästebannerissa, sivusto asettaa lisäksi kävijälaskurin evästeen (fx_visitor_id, voimassa vuoden) ja tallentaa käyntitapahtuman, jotta kävijämäärät voidaan laskea. Ilman suostumustasi kävijälaskurin evästettä ei aseteta eikä käyntiä tallenneta. Markkinointievästeitä ei käytetä.",
    providerTitle: "Palveluntarjoajien varaukset",
    provider: "Finland Experience ohjaa käyttäjän ulkoisen palveluntarjoajan omalle sivulle. Varaus, maksu ja sopimus tehdään palveluntarjoajan kanssa tämän omien järjestelmien ja ehtojen mukaisesti.",
    note: "Käsittelyn peruste on yhteydenoton hoitaminen ja oikeutettu etu palvelun kehittämiseen; uutiskirje perustuu suostumukseen (double opt-in). Tietoja säilytetään vain niin kauan kuin asian hoitaminen vaatii, minkä jälkeen ne poistetaan. Käsittelijöinä toimivat Supabase (tietokanta), Vercel (hosting), Resend (sähköposti) ja tarvittaessa OpenAI (AI-toiminnot). Sinulla on oikeus tarkastaa, oikaista ja poistaa tietosi sekä tehdä valitus tietosuojavaltuutetulle (tietosuoja.fi). Uutiskirjeen voi perua milloin tahansa.",
  },
  es: {
    eyebrow: "Finland Experience",
    title: "Privacidad",
    intro: "Esta página resume cómo puede tratar datos el sitio Finland Experience. El responsable del tratamiento es tmi Tonin autopalvelu (Toni Jukka), Salo, Finlandia. Para asuntos de privacidad, usa el formulario de contacto del sitio.",
    dataTitle: "¿Qué datos puede tratar el sitio?",
    data: "Los formularios de contacto pueden tratar datos como nombre, correo electrónico y mensaje para gestionar la solicitud. Los formularios de planificación y concierge pueden incluir además duración del viaje, número de personas, presupuesto, intereses y preferencias de viaje.",
    aiTitle: "Servicios de IA",
    ai: "El asistente de viajes y las funciones de traducción utilizan un servicio externo de IA cuando están habilitados mediante las variables de entorno correspondientes. No deben introducirse datos personales en los campos de IA salvo que la función esté diseñada expresamente para ello.",
    cookiesTitle: "Cookies",
    cookies: "El sitio utiliza una cookie necesaria para recordar tu elección de cookies. Si aceptas la medición de visitas en el banner de cookies, el sitio instala además una cookie de contador de visitantes (fx_visitor_id, válida durante un año) y registra la visita para poder contar los visitantes. Sin tu consentimiento no se instala esa cookie ni se registra la visita. No se usan cookies de marketing.",
    providerTitle: "Reservas con proveedores",
    provider: "Finland Experience dirige al usuario al sitio del proveedor externo. La reserva, el pago y el contrato se realizan directamente con el proveedor según sus propios sistemas y condiciones.",
    note: "La base del tratamiento es gestionar tu solicitud y el interés legítimo de mejorar el servicio; el boletín se basa en tu consentimiento (doble opt-in). Los datos se conservan solo el tiempo necesario. Encargados: Supabase (base de datos), Vercel (alojamiento), Resend (correo) y, en su caso, OpenAI (funciones de IA). Tienes derecho de acceso, rectificación y supresión, y a reclamar ante la autoridad finlandesa de protección de datos (tietosuoja.fi).",
  },
  en: {
    eyebrow: "Finland Experience",
    title: "Privacy",
    intro: "This page summarises the main ways the Finland Experience site may handle data. The data controller is tmi Tonin autopalvelu (Toni Jukka), Salo, Finland. For privacy matters, use the site contact form.",
    dataTitle: "What data may the site handle?",
    data: "Contact forms may handle information such as name, email address and message to manage the enquiry. Planning and concierge forms may also include trip length, number of people, budget, interests and travel preferences.",
    aiTitle: "AI services",
    ai: "The travel advisor and translation features use an external AI service when enabled through the relevant environment variables. Personal data should not be entered into AI fields unless the specific feature is expressly designed for it.",
    cookiesTitle: "Cookies",
    cookies: "The site uses one necessary preference cookie to remember your cookie choice. If you accept visitor measurement in the cookie banner, the site also sets a visitor-counter cookie (fx_visitor_id, valid for one year) and records the visit so visitor numbers can be counted. Without your consent, that cookie is not set and the visit is not recorded. Marketing cookies are not used.",
    providerTitle: "Bookings with providers",
    provider: "Finland Experience directs users to external provider websites. Booking, payment and the contract are completed directly with the provider under the provider's own systems and terms.",
    note: "Processing is based on handling your enquiry and our legitimate interest in improving the service; the newsletter is based on consent (double opt-in). Data is kept only as long as needed to handle the matter. Processors: Supabase (database), Vercel (hosting), Resend (email) and, where enabled, OpenAI (AI features). You have the right to access, rectify and erase your data and to complain to the Finnish Data Protection Ombudsman (tietosuoja.fi).",
  },
  de: {
    eyebrow: "Finland Experience",
    title: "Datenschutz",
    intro: "Diese Seite fasst die wichtigsten Arten zusammen, wie die Website Finland Experience Daten verarbeiten kann. Verantwortlicher ist tmi Tonin autopalvelu (Toni Jukka), Salo, Finnland. Für Datenschutzanliegen nutzen Sie das Kontaktformular der Website.",
    dataTitle: "Welche Daten kann die Website verarbeiten?",
    data: "Kontaktformulare können Angaben wie Name, E-Mail-Adresse und Nachricht zur Bearbeitung der Anfrage verarbeiten. Planungs- und Concierge-Formulare können außerdem Reisedauer, Personenzahl, Budget, Interessen und Reisewünsche enthalten.",
    aiTitle: "KI-Dienste",
    ai: "Der Reiseassistent und die Übersetzungsfunktionen nutzen einen externen KI-Dienst, wenn sie über die entsprechenden Umgebungsvariablen aktiviert sind. Personenbezogene Daten sollten nicht in KI-Felder eingegeben werden, es sei denn, die jeweilige Funktion ist ausdrücklich dafür vorgesehen.",
    cookiesTitle: "Cookies",
    cookies: "Die Website verwendet ein notwendiges Einstellungs-Cookie, um Ihre Cookie-Wahl zu speichern. Wenn Sie die Besuchermessung im Cookie-Banner akzeptieren, setzt die Website außerdem ein Besucherzähler-Cookie (fx_visitor_id, ein Jahr gültig) und speichert den Besuch, damit Besucherzahlen gezählt werden können. Ohne Ihre Einwilligung wird dieses Cookie nicht gesetzt und der Besuch nicht gespeichert. Marketing-Cookies werden nicht verwendet.",
    providerTitle: "Buchungen bei Anbietern",
    provider: "Finland Experience leitet Nutzer zu den Websites externer Anbieter weiter. Buchung, Zahlung und Vertrag erfolgen direkt beim Anbieter nach dessen eigenen Systemen und Bedingungen.",
    note: "Die Verarbeitung beruht auf der Bearbeitung Ihrer Anfrage und unserem berechtigten Interesse an der Verbesserung des Dienstes; der Newsletter beruht auf Einwilligung (Double Opt-in). Daten werden nur so lange gespeichert, wie es zur Bearbeitung nötig ist. Auftragsverarbeiter: Supabase (Datenbank), Vercel (Hosting), Resend (E-Mail) und ggf. OpenAI (KI-Funktionen). Sie haben Rechte auf Auskunft, Berichtigung und Löschung sowie Beschwerde beim finnischen Datenschutzbeauftragten (tietosuoja.fi).",
  },
} as const;

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === "es" ? "es" : rawLocale === "en" ? "en" : rawLocale === "de" ? "de" : "fi";
  const t = copy[locale];
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">{t.eyebrow}</p>
      <h1 className="mt-2 text-4xl font-bold text-brand-950">{t.title}</h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-slate-700">
        <p>{t.intro}</p>
        <section><h2 className="text-xl font-bold text-brand-950">{t.dataTitle}</h2><p className="mt-2">{t.data}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.aiTitle}</h2><p className="mt-2">{t.ai}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.cookiesTitle}</h2><p className="mt-2">{t.cookies}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.providerTitle}</h2><p className="mt-2">{t.provider}</p></section>
        <p className="rounded-2xl bg-amber-50 p-5 text-sm leading-7 text-amber-900">{t.note}</p>
      </div>
    </div>
  );
}
