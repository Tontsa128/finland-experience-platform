import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";

const copy = {
  fi: { title: "Saavutettavuusseloste", intro: "Finland Experience pyrkii täyttämään WCAG 2.2 AA -tason vaatimukset. Sivustolla on ohituslinkki sisältöön, näppäimistönavigointi, vaihtoehtoiset tekstit kuville ja riittävät kontrastit pääsisällössä.", limitsTitle: "Tunnetut rajoitukset", limits: "Osa vanhemmista kuvista ja kolmansien osapuolten upotuksista (kartat) ei välttämättä täytä kaikkia vaatimuksia. Pieniä tekstejä ja kosketuskohteita parannetaan jatkuvasti.", feedbackTitle: "Palaute", feedback: "Jos huomaat saavutettavuusongelman, kerro siitä yhteydenottolomakkeella. Vastaamme mahdollisimman pian.", contact: "Yhteydenottolomake" },
  en: { title: "Accessibility statement", intro: "Finland Experience aims to meet WCAG 2.2 AA. The site has a skip link, keyboard navigation, image alt texts and sufficient contrast in main content.", limitsTitle: "Known limitations", limits: "Some older images and third-party embeds (maps) may not meet every requirement. Small text and touch targets are being improved continuously.", feedbackTitle: "Feedback", feedback: "If you notice an accessibility problem, tell us via the contact form. We reply as soon as possible.", contact: "Contact form" },
  es: { title: "Declaración de accesibilidad", intro: "Finland Experience aspira a cumplir WCAG 2.2 AA. El sitio tiene enlace para saltar al contenido, navegación por teclado, textos alternativos y contraste suficiente.", limitsTitle: "Limitaciones conocidas", limits: "Algunas imágenes antiguas e incrustaciones de terceros (mapas) pueden no cumplir todos los requisitos.", feedbackTitle: "Comentarios", feedback: "Si detectas un problema de accesibilidad, cuéntanoslo con el formulario de contacto.", contact: "Formulario de contacto" },
  de: { title: "Erklärung zur Barrierefreiheit", intro: "Finland Experience strebt WCAG 2.2 AA an. Die Website bietet Sprunglink, Tastaturnavigation, Alt-Texte und ausreichende Kontraste.", limitsTitle: "Bekannte Einschränkungen", limits: "Einige ältere Bilder und Drittanbieter-Einbettungen (Karten) erfüllen möglicherweise nicht alle Anforderungen.", feedbackTitle: "Feedback", feedback: "Wenn Sie ein Barrierefreiheitsproblem bemerken, melden Sie es über das Kontaktformular.", contact: "Kontaktformular" },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = raw === "es" ? "es" : raw === "en" ? "en" : raw === "de" ? "de" : "fi";
  return buildLocalizedMetadata({ locale, title: copy[locale].title, description: copy[locale].intro, path: "accessibility" });
}

export default async function AccessibilityPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale: Locale = raw === "es" ? "es" : raw === "en" ? "en" : raw === "de" ? "de" : "fi";
  const t = copy[locale];
  return (
    <div className="bg-white"><section className="container-narrow max-w-3xl py-14 sm:py-20">
      <h1 className="font-display text-4xl font-bold text-brand-950 sm:text-5xl">{t.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-slate-700">{t.intro}</p>
      <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{t.limitsTitle}</h2>
      <p className="mt-3 leading-relaxed text-slate-700">{t.limits}</p>
      <h2 className="mt-10 font-display text-2xl font-bold text-brand-950">{t.feedbackTitle}</h2>
      <p className="mt-3 leading-relaxed text-slate-700">{t.feedback}</p>
      <Link href={`/${locale}/contact`} className="mt-6 inline-flex min-h-11 items-center rounded-full bg-brand-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-800">{t.contact}</Link>
    </section></div>
  );
}
