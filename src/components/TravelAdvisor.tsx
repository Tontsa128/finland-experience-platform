'use client';
import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { X, Sparkles, ArrowUpRight, Send } from 'lucide-react';
import { displayNameFromSlug } from '@/lib/utils';

type Language = 'fi' | 'es' | 'en' | 'de';
type Recommendation = {
  type: 'destination' | 'accommodation' | 'experience' | 'event';
  slug: string;
  reason: string;
  name?: string;
  image?: string;
  href?: string;
  externalUrl?: string;
  meta?: string;
};
type Message = { role: 'user' | 'assistant'; text: string; recommendations?: Recommendation[]; quickReplies?: string[] };

const copy = {
  fi: { button: 'Kysy avustajalta', title: 'Suomen matka-avustaja', placeholder: 'Esim. rauhallinen mökki saunalla kahdelle', send: 'Lähetä', intro: 'Hei! Kerro omin sanoin, mitä etsit — majoitusta, ravintolaa, elämystä tai tapahtumaa. Suosittelen vain tarkistetusta katalogista, enkä keksi hintoja tai saatavuutta.', typing: 'Etsin tarkistetusta katalogista…', error: 'Viestin lähetys ei onnistunut juuri nyt. Yritä hetken kuluttua uudelleen.', verified: 'Tarkistettu katalogi', book: 'Varaa palveluntarjoajalta', details: 'Katso kohde', privacy: 'Keskustelua ei tallenneta. Varaukset tehdään suoraan palveluntarjoajalta.', close: 'Sulje', you: 'Sinä', assistant: 'Avustaja' },
  en: { button: 'Ask the advisor', title: 'Finland travel advisor', placeholder: 'E.g. a quiet cottage with sauna for two', send: 'Send', intro: 'Hi! Tell me in your own words what you are looking for — accommodation, a restaurant, an experience or an event. I only recommend from the verified catalogue and never invent prices or availability.', typing: 'Searching the verified catalogue…', error: 'Sending failed just now. Please try again in a moment.', verified: 'Verified catalogue', book: 'Book with the provider', details: 'View item', privacy: 'This conversation is not stored. Bookings are made directly with the provider.', close: 'Close', you: 'You', assistant: 'Advisor' },
  es: { button: 'Preguntar al asistente', title: 'Asistente de viaje en Finlandia', placeholder: 'Ej. una cabaña tranquila con sauna para dos', send: 'Enviar', intro: '¡Hola! Cuéntame con tus palabras qué buscas: alojamiento, un restaurante, una experiencia o un evento. Solo recomiendo opciones del catálogo verificado y nunca invento precios ni disponibilidad.', typing: 'Buscando en el catálogo verificado…', error: 'El envío ha fallado ahora. Inténtalo de nuevo en un momento.', verified: 'Catálogo verificado', book: 'Reservar con el proveedor', details: 'Ver destino', privacy: 'Esta conversación no se guarda. Las reservas se hacen directamente con el proveedor.', close: 'Cerrar', you: 'Tú', assistant: 'Asistente' },
  de: { button: 'Assistenten fragen', title: 'Finnland-Reiseassistent', placeholder: 'Z. B. ein ruhiges Ferienhaus mit Sauna für zwei', send: 'Senden', intro: 'Hallo! Erzählen Sie mir in eigenen Worten, wonach Sie suchen — Unterkunft, Restaurant, Erlebnis oder Veranstaltung. Ich empfehle nur aus dem geprüften Katalog und erfinde keine Preise oder Verfügbarkeiten.', typing: 'Suche im geprüften Katalog…', error: 'Das Senden hat gerade nicht funktioniert. Bitte versuchen Sie es gleich noch einmal.', verified: 'Geprüfter Katalog', book: 'Beim Anbieter buchen', details: 'Details ansehen', privacy: 'Dieses Gespräch wird nicht gespeichert. Buchungen erfolgen direkt beim Anbieter.', close: 'Schließen', you: 'Sie', assistant: 'Assistent' },
} as const;

type AdvisorCatalog = {
  destinations: { slug: string; name: LocalizedContent<string>; description: LocalizedContent<string>; tags: string[]; activities: string[]; verified?: boolean }[];
  accommodations: { slug: string; name: LocalizedContent<string>; description: LocalizedContent<string>; location: string; features: string[]; price: number; verified?: boolean }[];
  experiences: { slug: string; name: LocalizedContent<string>; description: LocalizedContent<string>; region: string; tags: string[]; price: number; verified?: boolean }[];
};

export default function TravelAdvisor({ language: initialLanguage, catalog, embedded = false, suggestions = [] }: { language?: Language; catalog: AdvisorCatalog; embedded?: boolean; suggestions?: string[] }) {
  const [language, setLanguage] = useState<Language>(initialLanguage || 'fi');
  const [open, setOpen] = useState(Boolean(embedded));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const lang = new URLSearchParams(window.location.search).get('lang');
    if (lang === 'fi' || lang === 'es' || lang === 'en' || lang === 'de') setLanguage(lang);
  }, []);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, loading]);

  const t = copy[language];
  const shown: Message[] = messages.length ? messages : [{ role: 'assistant', text: t.intro }];

  function fallbackCard(r: Recommendation): Recommendation {
    if (r.name && r.href) return r;
    const source = r.type === 'destination' ? catalog.destinations.find((x) => x.slug === r.slug)
      : r.type === 'accommodation' ? catalog.accommodations.find((x) => x.slug === r.slug)
      : catalog.experiences.find((x) => x.slug === r.slug);
    return {
      ...r,
      name: r.name || source?.name[language] || source?.name.en || displayNameFromSlug(r.slug),
      href: r.href || `/${language}/${r.type === 'accommodation' ? 'accommodations' : r.type === 'destination' ? 'destinations' : r.type === 'event' ? 'events' : 'experiences'}/${r.slug}`,
    };
  }

  async function ask(e: FormEvent | null, override?: string) {
    e?.preventDefault();
    const q = (override ?? input).trim();
    if (!q || loading) return;
    setInput('');
    const history = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setLoading(true);
    try {
      const response = await fetch('/api/travel-advisor', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ question: q, language, history }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'Advisor unavailable.');
      if (body.language && body.language !== language) setLanguage(body.language as Language);
      setMessages((prev) => [...prev, {
        role: 'assistant',
        text: body.answer || '',
        recommendations: Array.isArray(body.recommendations) ? body.recommendations.map(fallbackCard) : [],
        quickReplies: Array.isArray(body.quickReplies) ? body.quickReplies : undefined,
      }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', text: t.error }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  return (
    <div className={embedded ? 'w-full' : 'fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3 right-auto z-[60] sm:bottom-5 sm:left-auto sm:right-24'}>
      {!open && (
        <button type="button" onClick={() => setOpen(true)} aria-expanded="false" aria-label={t.button} title={t.button} className="group flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-brand-950/95 p-0 text-sm font-extrabold text-white shadow-2xl shadow-black/20 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-brand-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 sm:h-auto sm:w-auto sm:px-5 sm:py-3.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gold-400 text-brand-950"><Sparkles className="h-4 w-4" /></span>
          <span className="hidden sm:inline">{t.button}</span>
          <ArrowUpRight className="hidden h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" />
        </button>
      )}
      {open && (
        <div role="dialog" aria-label={t.title} className={embedded ? 'relative w-full min-w-0 max-w-full overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/90 text-slate-900 shadow-[0_18px_50px_rgba(28,54,42,.12)] backdrop-blur-sm' : 'absolute bottom-0 left-0 flex max-h-[min(78dvh,680px)] w-[calc(100vw-1.5rem)] max-w-[calc(100vw-1.5rem)] min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-white/20 bg-white text-slate-900 shadow-2xl shadow-black/25 sm:bottom-0 sm:left-auto sm:right-0 sm:w-[min(92vw,430px)]'}>
          <div className="flex min-w-0 items-center justify-between gap-3 bg-brand-950 px-4 py-4 text-white sm:px-5">
            <div className="flex min-w-0 items-center gap-2 font-bold">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-brand-950"><Sparkles className="h-4 w-4" /></span>
              <div className="min-w-0">
                <div className="break-words text-sm leading-snug">{t.title}</div>
                <div className="break-words text-[10px] font-medium uppercase tracking-[.16em] text-white/55">Finland Experience · {t.verified}</div>
              </div>
            </div>
            {!embedded && (
              <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full p-2 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div ref={scrollRef} aria-live="polite" className={`min-w-0 overflow-y-auto p-4 sm:p-5 ${embedded ? 'max-h-[32rem]' : 'min-h-0 flex-1'}`}>
            <div className="space-y-3">
              {shown.map((message, index) => (
                <div key={index} className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                  <div className={message.role === 'user'
                    ? 'max-w-[85%] rounded-2xl rounded-br-md bg-brand-900 px-4 py-3 text-sm leading-6 text-white'
                    : 'w-full max-w-[95%] rounded-2xl rounded-bl-md border border-emerald-100 bg-emerald-50/70 px-4 py-3 text-sm leading-6 text-slate-700'}>
                    <span className="sr-only">{message.role === 'user' ? t.you : t.assistant}: </span>
                    <p className="whitespace-pre-wrap break-words">{message.text}</p>
                    {message.recommendations && message.recommendations.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {message.recommendations.map((r) => (
                          <article key={r.type + r.slug} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                            {r.image && (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img src={r.image} alt={r.name || ''} loading="lazy" className="h-28 w-full object-cover" />
                            )}
                            <div className="p-3">
                              <h4 className="break-words font-display text-base font-bold leading-tight text-brand-950">{r.name}</h4>
                              {r.meta && <p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-slate-500">{r.meta}</p>}
                              {r.reason && <p className="mt-1 line-clamp-3 break-words text-xs leading-5 text-slate-600">{r.reason}</p>}
                              <div className="mt-2 flex flex-wrap gap-2">
                                {r.href && <Link href={r.href} className="rounded-full bg-brand-50 px-3 py-1.5 text-[11px] font-bold text-brand-900 transition hover:bg-brand-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700">{t.details}</Link>}
                                {r.externalUrl && <a href={r.externalUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-900 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700">{t.book}</a>}
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    )}
                    {message.quickReplies && message.quickReplies.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.quickReplies.map((reply) => (
                          <button key={reply} type="button" onClick={() => void ask(null, reply)} className="rounded-full border border-brand-100 bg-white px-3 py-2 text-left text-[11px] font-semibold leading-snug text-brand-900 transition hover:border-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700">{reply}</button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start" role="status">
                  <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-slate-50 px-4 py-3 text-sm text-slate-500">
                    <span className="flex gap-1" aria-hidden="true">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-brand-400 [animation-delay:240ms]" />
                    </span>
                    {t.typing}
                  </div>
                </div>
              )}
            </div>
            {embedded && messages.length === 0 && suggestions.length > 0 && (
              <div className="mt-4 flex min-w-0 max-w-full flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button key={suggestion} type="button" onClick={() => void ask(null, suggestion)} className="min-w-0 max-w-full whitespace-normal break-words rounded-full border border-brand-100 bg-brand-50 px-3 py-2 text-left text-[11px] font-semibold leading-snug text-brand-900 transition hover:border-brand-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700">{suggestion}</button>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 p-4 pt-3 sm:px-5">
            <form onSubmit={(e) => void ask(e)} className="flex min-w-0 max-w-full gap-2">
              <label htmlFor="travel-advisor-input" className="sr-only">{t.placeholder}</label>
              <input id="travel-advisor-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} required placeholder={t.placeholder} className="min-h-11 w-full min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-base outline-none focus:border-brand focus:ring-2 focus:ring-brand/15 sm:text-sm" />
              <button type="submit" disabled={loading} aria-label={t.send} className="flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-brand-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-brand-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2 disabled:opacity-60">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.send}</span>
              </button>
            </form>
            <p className="mt-2 text-[11px] leading-4 text-slate-500">{t.privacy}</p>
          </div>
        </div>
      )}
    </div>
  );
}
