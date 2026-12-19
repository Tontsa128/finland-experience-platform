'use client';
import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { X, Sparkles, ArrowUpRight } from 'lucide-react';
type Language = 'fi' | 'es' | 'en' | 'de';
const answers = {
  fi: { button:'Kysy avustajalta', title:'Suomen matka-avustaja', placeholder:'Esim. rauhallinen mökkiloma', send:'Etsi', intro:'Kerro mitä etsit. Näytän vaihtoehtoja vain tarkistetusta sisältökatalogista.' },
  es: { button:'Preguntar al asistente', title:'Asistente de viaje en Finlandia', placeholder:'Ej. una cabaña tranquila', send:'Buscar', intro:'Cuéntame qué buscas. Mostraré opciones únicamente del catálogo verificado.' },
  en: { button:'Ask the advisor', title:'Finland travel advisor', placeholder:'E.g. a quiet cottage holiday', send:'Search', intro:'Tell me what you are looking for. I will show options only from the verified catalogue.' },
  de: { button:'Assistenten fragen', title:'Finnland-Reiseassistent', placeholder:'Z. B. ein ruhiger Ferienhausurlaub', send:'Suchen', intro:'Erzählen Sie mir, wonach Sie suchen. Ich zeige nur Optionen aus dem geprüften Katalog.' },
};
type AdvisorCatalog = {
  destinations: { slug:string; name:LocalizedContent<string>; description:LocalizedContent<string>; tags:string[]; activities:string[]; verified?:boolean }[];
  accommodations: { slug:string; name:LocalizedContent<string>; description:LocalizedContent<string>; location:string; features:string[]; price:number; verified?:boolean }[];
  experiences: { slug:string; name:LocalizedContent<string>; description:LocalizedContent<string>; region:string; tags:string[]; price:number; verified?:boolean }[];
};

export default function TravelAdvisor({ language: initialLanguage, catalog, embedded = false, suggestions = [] }: { language?: Language; catalog: AdvisorCatalog; embedded?: boolean; suggestions?: string[] }) {
  const [language, setLanguage] = useState<Language>(initialLanguage || 'fi');
  const [open, setOpen] = useState(Boolean(embedded));
  const [question, setQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiRecommendations, setAiRecommendations] = useState<{type:'destination'|'accommodation'|'experience'; slug:string; reason:string}[]>([]);
  useEffect(() => { const lang = new URLSearchParams(window.location.search).get('lang'); if (lang === 'fi' || lang === 'es' || lang === 'en' || lang === 'de') setLanguage(lang); }, []);
  const t = answers[language];
  async function ask(e: FormEvent | null, override?: string) {
    e?.preventDefault(); const q = (override ?? question).trim(); if (!q || aiLoading) return; if (override) setQuestion(override);
    setAiLoading(true); setAiError(''); setAiAnswer(''); setAiRecommendations([]);
    try {
      const response = await fetch('/api/travel-advisor', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({ question:q, language }) });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Advisor unavailable.');
      setAiAnswer(body.answer || '');
      setAiRecommendations(Array.isArray(body.recommendations) ? body.recommendations : []);
    } catch {
      setAiError(language === 'fi' ? 'Haku ei onnistunut juuri nyt. Yritä hetken kuluttua uudelleen.' : language === 'es' ? 'La búsqueda no ha funcionado ahora. Inténtalo de nuevo en un momento.' : language === 'de' ? 'Die Suche hat gerade nicht funktioniert. Bitte versuchen Sie es gleich noch einmal.' : 'The search did not work just now. Please try again in a moment.');
    } finally { setAiLoading(false); }
  }
  return <div className={embedded ? "w-full" : "fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3 right-auto z-[60] sm:bottom-5 sm:left-auto sm:right-24"}>
    {!open && <button type="button" onClick={()=>setOpen(true)} aria-expanded="false" aria-label={t.button} title={t.button} className="group flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-brand-950/95 p-0 text-sm font-extrabold text-white shadow-2xl shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-brand-950"><Sparkles className="h-4 w-4" /></span><span className="hidden sm:inline">{t.button}</span><ArrowUpRight className="hidden h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" /></button>}
    {open && <div role="dialog" aria-label={t.title} className={embedded ? "relative w-full min-w-0 max-w-full overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/90 text-slate-900 shadow-[0_18px_50px_rgba(28,54,42,.12)] backdrop-blur-sm" : "absolute bottom-0 left-0 max-h-[min(72dvh,640px)] w-[calc(100vw-1.5rem)] max-w-[calc(100vw-1.5rem)] min-w-0 overflow-y-auto overflow-x-hidden rounded-[1.5rem] border border-white/20 bg-white text-slate-900 shadow-2xl shadow-black/25 sm:bottom-0 sm:left-auto sm:right-0 sm:w-[min(92vw,430px)]"}>
      <div className="flex min-w-0 items-center justify-between gap-3 bg-brand-950 px-4 py-4 text-white sm:px-5"><div className="flex min-w-0 items-center gap-2 font-bold"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-400 text-brand-950"><Sparkles className="h-4 w-4" /></span><div className="min-w-0"><div className="min-w-0 break-words text-sm leading-snug">{t.title}</div><div className="break-words text-[10px] font-medium uppercase tracking-[.16em] text-white/55">Finland Experience</div></div></div>{!embedded && <button type="button" onClick={()=>setOpen(false)} aria-label={language === "fi" ? "Sulje" : language === "es" ? "Cerrar" : "Close"} className="flex h-10 w-10 items-center justify-center rounded-full p-2 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300"><X className="h-4 w-4" /></button>}</div>
      <div className="min-w-0 p-4 sm:p-5"><p className="break-words text-sm leading-6 text-slate-600">{t.intro}</p><div className="mt-3 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-emerald-800">{language === "fi" ? "Tarkistettu katalogi" : language === "es" ? "Catálogo verificado" : language === "de" ? "Geprüfter Katalog" : "Verified catalogue"}</div>
        {aiLoading && <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-500">{language === 'fi' ? 'Etsin varmennetusta katalogista...' : language === 'es' ? 'Buscando en el catálogo verificado...' : language === 'de' ? 'Suche im geprüften Katalog...' : 'Searching the verified catalogue...'}</div>}
        {aiError && <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{aiError}</div>}
        {aiRecommendations.length > 0 && <div className="mt-4 space-y-2"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-600">{language === 'fi' ? 'Suositukset' : language === 'es' ? 'Recomendaciones' : language === 'de' ? 'Empfehlungen' : 'Recommendations'}</p>{aiRecommendations.map((r) => {
          const source = r.type === 'destination' ? catalog.destinations.find((x) => x.slug === r.slug) : r.type === 'accommodation' ? catalog.accommodations.find((x) => x.slug === r.slug) : catalog.experiences.find((x) => x.slug === r.slug);
          if (!source || source.verified === false) return null;
          const title = source.name[language] || source.name.en;
          const href = '/' + language + '/' + (r.type === 'accommodation' ? 'accommodations' : r.type === 'destination' ? 'destinations' : 'experiences') + '/' + r.slug;
          const meta = 'location' in source
            ? source.location
            : 'region' in source
              ? source.region
              : source.tags.slice(0,3).join(' · ');
          return <Link key={r.type + r.slug} href={href} className="group block min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 p-3 transition hover:-translate-y-0.5 hover:border-brand-200 hover:bg-brand-50"><div className="flex min-w-0 items-start justify-between gap-3"><div className="min-w-0 flex-1 break-words"><div className="break-words font-display text-base font-bold leading-tight text-brand-950 sm:text-lg">{title}</div><p className="mt-1 break-words text-xs leading-5 text-slate-600">{r.reason}</p><div className="mt-2 break-words text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">{meta}</div></div><ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-brand-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></div></Link>;
        })}</div>}
        {aiAnswer && <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-slate-700"><p className="mb-2 text-[10px] font-bold uppercase tracking-[.16em] text-emerald-800">{language === 'fi' ? 'Varmennettuun tietoon perustuva vastaus' : language === 'es' ? 'Respuesta basada en información verificada' : language === 'de' ? 'Antwort auf Basis geprüfter Informationen' : 'Answer based on verified information'}</p><p className="whitespace-pre-wrap">{aiAnswer}</p></div>}
        {embedded && suggestions.length > 0 && <div className="mt-4 flex min-w-0 max-w-full flex-wrap gap-2">{suggestions.map((suggestion) => <button key={suggestion} type="button" onClick={() => void ask(null, suggestion)} className="min-w-0 max-w-full whitespace-normal break-words rounded-full border border-brand-100 bg-brand-50 px-3 py-2 text-left text-[11px] font-semibold leading-snug text-brand-900 transition hover:border-brand-300 hover:bg-white">{suggestion}</button>)}</div>}
        <form onSubmit={(e) => void ask(e)} className="mt-4 flex min-w-0 max-w-full flex-col gap-2 sm:flex-row"><input value={question} onChange={(e)=>setQuestion(e.target.value)} required placeholder={t.placeholder} aria-label={t.placeholder} className="min-h-11 w-full min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 sm:text-sm" /><button type="submit" disabled={aiLoading} className="min-h-11 w-full shrink-0 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 sm:w-auto">{t.send}</button></form>
      </div></div>}
  </div>;
}