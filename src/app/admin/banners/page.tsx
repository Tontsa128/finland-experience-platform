"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { translateFinnishText } from "@/components/admin/AITranslationPanel";

type BannerLocale = "fi" | "es" | "en" | "de";
type Banner = {
  id: string; locale: BannerLocale; title: string; text: string | null;
  cta_label: string | null; cta_url: string | null; image_url: string | null;
  active: boolean; start_at: string | null; end_at: string | null; sort_order: number;
};
type BannerForm = {
  locale: BannerLocale; title: string; text: string; cta_label: string;
  cta_url: string; image_url: string; active: boolean;
  start_at: string; end_at: string; sort_order: number;
};

const blank: BannerForm = {
  locale: "fi", title: "", text: "", cta_label: "", cta_url: "",
  image_url: "", active: true, start_at: "", end_at: "", sort_order: 0,
};

const localeLabels: Record<BannerLocale, string> = {
  fi: "🇫🇮 Suomi", es: "🇪🇸 Español", en: "🇬🇧 English", de: "🇩🇪 Deutsch",
};

export default function BannersAdmin() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [form, setForm] = useState<BannerForm>(blank);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = useCallback(async () => {
    const response = await fetch("/api/admin/banners", { cache: "no-store" });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Bannerien lataus epäonnistui");
    setBanners(body.banners || []);
  }, []);

  useEffect(() => { load().catch((e) => setError(e.message)); }, [load]);

  const set = (key: keyof BannerForm, value: string | boolean | number) =>
    setForm((current) => ({ ...current, [key]: value }));

  async function uploadImage(file: File) {
    setUploading(true); setError("");
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("alt_fi", form.title || file.name);
      const response = await fetch("/api/admin/media/upload", { method: "POST", body });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Kuvan lataus epäonnistui");
      const url = payload.media?.url || payload.url;
      if (!url) throw new Error("Ladattu kuva ei palauttanut osoitetta.");
      set("image_url", url);
      setNotice("Kuva ladattu. Muista tallentaa banneri.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Kuvan lataus epäonnistui");
    } finally { setUploading(false); }
  }

  async function postBanner(payload: BannerForm) {
    const response = await fetch("/api/admin/banners", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = await response.json();
    if (!response.ok) throw new Error(body.error || "Tallennus epäonnistui");
  }

  async function save() {
    setError(""); setNotice(""); setBusy(true);
    try {
      if (!editing && form.locale === "fi") {
        // One Finnish offer becomes EN/ES/DE versions automatically.
        const [text, title, cta] = await Promise.all([
          translateFinnishText(form.text || form.title, "travel"),
          translateFinnishText(form.title, "travel"),
          form.cta_label ? translateFinnishText(form.cta_label, "button") : Promise.resolve(null),
        ]);
        await postBanner({ ...form, locale: "fi" });
        await postBanner({ ...form, locale: "en", title: title.english, text: text.english, cta_label: cta?.english || "" });
        await postBanner({ ...form, locale: "es", title: title.spanish, text: text.spanish, cta_label: cta?.spanish || "" });
        await postBanner({ ...form, locale: "de", title: title.german, text: text.german, cta_label: cta?.german || "" });
        setNotice("Tarjous julkaistu suomeksi, englanniksi, espanjaksi ja saksaksi. Käännöksiä voi korjata muokkaamalla kutakin kieliversiota erikseen.");
      } else {
        const response = await fetch("/api/admin/banners", {
          method: editing ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editing ? { ...form, id: editing } : form),
        });
        const body = await response.json();
        if (!response.ok) throw new Error(body.error || "Tallennus epäonnistui");
        setNotice("Banneri tallennettu.");
      }
      setEditing(null); setForm(blank); await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Tallennus epäonnistui");
    } finally { setBusy(false); }
  }

  async function remove(id: string) {
    if (!confirm("Poistetaanko banneri?")) return;
    await fetch("/api/admin/banners?id=" + id, { method: "DELETE" });
    await load();
  }

  function edit(banner: Banner) {
    setEditing(banner.id);
    setForm({
      locale: banner.locale, title: banner.title, text: banner.text || "",
      cta_label: banner.cta_label || "", cta_url: banner.cta_url || "",
      image_url: banner.image_url || "", active: banner.active,
      start_at: banner.start_at ? banner.start_at.slice(0, 16) : "",
      end_at: banner.end_at ? banner.end_at.slice(0, 16) : "",
      sort_order: banner.sort_order,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const input = "rounded-xl border border-slate-200 p-3 outline-none focus:border-emerald-500";

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[.18em] text-emerald-700">CMS / Mainokset ja tarjoukset</p>
            <h1 className="mt-2 text-3xl font-bold">Etusivun tarjouspaikat</h1>
            <p className="mt-2 max-w-2xl text-slate-500">
              Kirjoita tarjous suomeksi, lisää kuva ja voimassaoloaika. Englannin, espanjan ja saksan
              versiot syntyvät automaattisesti, ja niitä voi korjata käsin listasta.
            </p>
          </div>
          <Link href="/admin/cms" className="text-sm font-semibold text-emerald-700">← CMS</Link>
        </div>

        <section className="mt-8 rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">{editing ? "Muokkaa banneria" : "Uusi tarjous / mainos"}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <label className="grid gap-1 text-sm">
              <span>Kieli</span>
              <select value={form.locale} onChange={(e) => set("locale", e.target.value as BannerLocale)} className={input}>
                {(Object.keys(localeLabels) as BannerLocale[]).map((locale) => (
                  <option key={locale} value={locale}>{localeLabels[locale]}</option>
                ))}
              </select>
              {!editing && form.locale === "fi" && (
                <span className="text-xs text-emerald-700">Suomeksi tallennettaessa EN/ES/DE-versiot luodaan automaattikäännöksellä.</span>
              )}
            </label>
            <label className="grid gap-1 text-sm">
              <span>Otsikko *</span>
              <input value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Esim. Kesätarjous: kaksi yötä saaristomökissä" className={input} />
            </label>
            <label className="grid gap-1 text-sm md:col-span-2">
              <span>Teksti</span>
              <textarea value={form.text} onChange={(e) => set("text", e.target.value)} placeholder="Lyhyt kuvaus tarjouksesta" rows={3} className={input} />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Painikkeen teksti</span>
              <input value={form.cta_label} onChange={(e) => set("cta_label", e.target.value)} placeholder="Esim. Katso tarjous" className={input} />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Linkki (sivuston sisäinen tai https://…)</span>
              <input value={form.cta_url} onChange={(e) => set("cta_url", e.target.value)} placeholder="/fi/destinations tai https://palveluntarjoaja.fi" className={input} />
            </label>
            <label className="grid gap-1 text-sm md:col-span-2">
              <span>Kuva</span>
              <span className="flex flex-wrap items-center gap-3">
                <input
                  type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                  disabled={uploading}
                  onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadImage(file); }}
                  className="text-sm"
                />
                <span className="text-xs text-slate-400">{uploading ? "Ladataan…" : "tai liitä kuvan URL alle"}</span>
              </span>
              <input value={form.image_url} onChange={(e) => set("image_url", e.target.value)} placeholder="Kuvan URL" className={input} />
              {form.image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={form.image_url} alt={form.title || "Bannerin kuva"} className="mt-2 h-40 w-full rounded-xl object-cover" />
              )}
            </label>
            <label className="grid gap-1 text-sm">
              <span>Alkaa</span>
              <input type="datetime-local" value={form.start_at} onChange={(e) => set("start_at", e.target.value)} className={input} />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Päättyy</span>
              <input type="datetime-local" value={form.end_at} onChange={(e) => set("end_at", e.target.value)} className={input} />
            </label>
            <label className="grid gap-1 text-sm">
              <span>Järjestys (pienempi ensin)</span>
              <input type="number" value={form.sort_order} onChange={(e) => set("sort_order", Number(e.target.value))} className={input} />
            </label>
            <label className="flex items-center gap-2 self-end rounded-xl border border-slate-200 p-3">
              <input type="checkbox" checked={form.active} onChange={(e) => set("active", e.target.checked)} />
              Näkyvissä etusivulla
            </label>
          </div>
          <div className="mt-4 flex gap-3">
            <button onClick={save} disabled={busy || !form.title.trim()} className="rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white disabled:opacity-50">
              {busy ? "Tallennetaan ja käännetään…" : editing ? "Tallenna muutokset" : "Julkaise tarjous"}
            </button>
            {editing && (
              <button onClick={() => { setEditing(null); setForm(blank); }} className="rounded-xl bg-slate-100 px-5 py-3">Peruuta</button>
            )}
          </div>
          {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          {notice && <p className="mt-3 text-sm text-emerald-700">{notice}</p>}
        </section>

        <section className="mt-6 grid gap-4">
          {banners.map((banner) => (
            <article key={banner.id} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  {banner.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={banner.image_url} alt={banner.title} className="hidden h-20 w-32 rounded-xl object-cover sm:block" />
                  )}
                  <div>
                    <span className="text-xs font-bold uppercase text-emerald-700">{localeLabels[banner.locale] || banner.locale}</span>
                    <h2 className="mt-1 text-xl font-semibold">{banner.title}</h2>
                    <p className="mt-2 text-sm text-slate-500">{banner.text}</p>
                    <p className="mt-3 text-xs text-slate-400">
                      {banner.start_at ? "Alkaa " + new Date(banner.start_at).toLocaleString("fi-FI") : "Heti"} ·{" "}
                      {banner.end_at ? "Päättyy " + new Date(banner.end_at).toLocaleString("fi-FI") : "Ei päättymisaikaa"} ·{" "}
                      {banner.active ? "Näkyvissä" : "Piilotettu"} · Järjestys {banner.sort_order}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-3 text-sm">
                  <button onClick={() => edit(banner)} className="font-semibold text-emerald-700">Muokkaa</button>
                  <button onClick={() => remove(banner.id)} className="font-semibold text-red-600">Poista</button>
                </div>
              </div>
            </article>
          ))}
          {!banners.length && (
            <p className="rounded-2xl border bg-white p-5 text-sm text-slate-500">
              Ei vielä tarjouksia. Lisää ensimmäinen yllä olevalla lomakkeella — se näkyy etusivulla heti tallennuksen jälkeen.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
