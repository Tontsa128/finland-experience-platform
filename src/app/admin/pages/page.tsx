"use client";
import Link from "next/link";
import { useEffect,useState } from "react";
import { translateFinnishText } from "@/components/admin/AITranslationPanel";

type Page={id:string;slug:string;locale:string;title:string;content:string|null;seo_title:string|null;seo_description:string|null;canonical_url:string|null;noindex:boolean;published:boolean;publish_at:string|null};
type Revision={id:string;created_at:string;payload:Page};
const empty:Page={id:"",slug:"",locale:"fi",title:"",content:"",seo_title:"",seo_description:"",canonical_url:"",noindex:false,published:false,publish_at:null};

export default function PagesAdminPage(){
 const [pages,setPages]=useState<Page[]>([]); const [form,setForm]=useState<Page>(empty); const [error,setError]=useState(""); const [notice,setNotice]=useState(""); const [busy,setBusy]=useState(false); const [revisions,setRevisions]=useState<Revision[]>([]);
 async function load(){const r=await fetch("/api/admin/pages",{cache:"no-store"});const b=await r.json();if(!r.ok)throw new Error(b.error||"Sivuja ei voitu ladata.");setPages(b.pages||[]);}
 useEffect(()=>{load().catch(e=>setError(e.message));},[]);
 useEffect(()=>{if(!form.id){setRevisions([]);return;}fetch(`/api/admin/revisions?entity_type=site_page&entity_id=${encodeURIComponent(form.id)}`,{cache:"no-store"}).then(async r=>{const b=await r.json();if(!r.ok)throw new Error(b.error||"Versiohistoriaa ei voitu ladata.");setRevisions(b.revisions||[]);}).catch(e=>setError(e.message));},[form.id]);
 async function save(){setBusy(true);setError("");setNotice("");try{
  if(form.locale==="fi"){
    const existingTranslations=pages.filter(p=>p.slug===form.slug&&p.locale!=="fi");
    if(existingTranslations.length&&!confirm("Sivulla on jo käännösversiot ("+existingTranslations.map(p=>p.locale.toUpperCase()).join(", ")+"). Päivitetäänkö ne automaattikäännöksellä? Käsin tehdyt korjaukset menetetään. Peruuta säilyttääksesi ne ja tallenna kieliversiot erikseen.")){
      const r=await fetch("/api/admin/pages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      const b=await r.json();if(!r.ok)throw new Error(b.error||"Tallennus epäonnistui.");
      setNotice("Vain suomenkielinen sivu tallennettiin. Käännösversiot säilytettiin ennallaan.");
      await load();return;
    }
    const emptyTr={english:"",spanish:"",german:"",translations:{}};
    const [titleTr,contentTr,seoTitleTr,seoDescTr]=await Promise.all([
      translateFinnishText(form.title,"travel"),
      form.content?.trim()?translateFinnishText(form.content,"travel"):Promise.resolve(emptyTr),
      form.seo_title?.trim()?translateFinnishText(form.seo_title,"seo"):Promise.resolve(emptyTr),
      form.seo_description?.trim()?translateFinnishText(form.seo_description,"seo"):Promise.resolve(emptyTr),
    ]);
    const {id: _id, ...base}=form;
    const requests=[
      {...base,locale:"fi"},
      {...base,locale:"en",title:titleTr.english,content:contentTr.english,seo_title:seoTitleTr.english||null,seo_description:seoDescTr.english||null},
      {...base,locale:"es",title:titleTr.spanish,content:contentTr.spanish,seo_title:seoTitleTr.spanish||null,seo_description:seoDescTr.spanish||null},
      {...base,locale:"de",title:titleTr.german,content:contentTr.german,seo_title:seoTitleTr.german||null,seo_description:seoDescTr.german||null}
    ];
    for(const payload of requests){
      const r=await fetch("/api/admin/pages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const b=await r.json();if(!r.ok)throw new Error(b.error||"Tallennus epäonnistui.");
    }
    setNotice("Sivu tallennettu. EN-, ES- ja DE-versiot sekä SEO-kentät päivitettiin automaattikäännöksellä.");
  } else {
    const r=await fetch("/api/admin/pages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
    const b=await r.json();if(!r.ok)throw new Error(b.error||"Tallennus epäonnistui.");setNotice("Sivu tallennettu.");setForm(b.page);
  }
  await load();
 }catch(e){setError(e instanceof Error?e.message:"Tallennus epäonnistui.");}finally{setBusy(false);}}
 async function remove(page:Page){if(!confirm(`Poistetaanko sivu "${page.title}"?`))return;const r=await fetch(`/api/admin/pages?slug=${encodeURIComponent(page.slug)}&locale=${page.locale}`,{method:"DELETE"});const b=await r.json();if(!r.ok){setError(b.error||"Poisto epäonnistui.");return;}if(form.id===page.id)setForm(empty);await load();}
 async function restore(revision:Revision){if(!confirm(`Palautetaanko versio ${new Date(revision.created_at).toLocaleString("fi-FI")}? Nykyinen sisältö tallennetaan historiaan.`))return;setBusy(true);setError("");try{const r=await fetch("/api/admin/revisions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({revisionId:revision.id})});const b=await r.json();if(!r.ok)throw new Error(b.error||"Versiota ei voitu palauttaa.");await load();const restored=(b.result||revision.payload) as Page;setForm(restored);setNotice("Aiempi sivuversio palautettu.");}catch(e){setError(e instanceof Error?e.message:"Palautus epäonnistui.");}finally{setBusy(false);}}
 return <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-8"><div className="mx-auto max-w-7xl">
  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-semibold text-emerald-700">CMS / Sivut</p><h1 className="mt-1 text-3xl font-bold text-slate-950">Luo ja muokkaa sivuja</h1><p className="mt-2 max-w-2xl text-slate-500">Luo uusia sisältösivuja ilman koodimuutoksia. Julkaisematon sivu ei näy julkisella sivustolla.</p></div><Link href="/admin/cms" className="text-sm font-semibold text-emerald-700">← CMS</Link></div>
  <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.5fr]">
   <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-center justify-between"><h2 className="font-semibold">Sivut</h2><button onClick={()=>setForm(empty)} className="rounded-lg bg-slate-950 px-3 py-2 text-xs font-semibold text-white">+ Uusi</button></div><div className="mt-4 space-y-2">{pages.map(p=><button key={p.id} onClick={()=>setForm(p)} className="w-full rounded-xl border border-slate-200 p-3 text-left hover:border-emerald-300"><div className="flex items-center justify-between gap-2"><span className="font-semibold">{p.title}</span><span className="text-xs text-slate-400">{p.locale.toUpperCase()}</span></div><p className="mt-1 text-xs text-slate-500">/{p.locale}/pages/{p.slug} · {p.published?"Julkaistu":"Luonnos"}</p></button>)}</div></section>
   <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <h2 className="font-semibold">{form.id?"Muokkaa sivua":"Uusi sivu"}</h2>
    <div className="mt-4 grid gap-4 sm:grid-cols-2">
     <label className="text-sm font-semibold">Slug<input value={form.slug} onChange={e=>setForm({...form,slug:e.target.value})} placeholder="yritys" className="mt-2 w-full rounded-xl border px-3 py-3"/></label>
     <label className="text-sm font-semibold">Kieli<select value={form.locale} onChange={e=>setForm({...form,locale:e.target.value})} className="mt-2 w-full rounded-xl border px-3 py-3"><option value="fi">Suomi</option><option value="es">Español</option><option value="en">English</option><option value="de">Deutsch</option></select></label>
     <label className="text-sm font-semibold sm:col-span-2">Otsikko<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} className="mt-2 w-full rounded-xl border px-3 py-3"/></label>
     <label className="text-sm font-semibold sm:col-span-2">Sisältö<textarea value={form.content||""} onChange={e=>setForm({...form,content:e.target.value})} rows={12} className="mt-2 w-full rounded-xl border px-3 py-3 font-sans leading-6"/></label>
     <label className="text-sm font-semibold">SEO-otsikko<input value={form.seo_title||""} onChange={e=>setForm({...form,seo_title:e.target.value})} className="mt-2 w-full rounded-xl border px-3 py-3"/></label>
     <label className="text-sm font-semibold">SEO-kuvaus<input value={form.seo_description||""} onChange={e=>setForm({...form,seo_description:e.target.value})} className="mt-2 w-full rounded-xl border px-3 py-3"/></label>
     <label className="text-sm font-semibold">Ajastettu julkaisu<input type="datetime-local" value={form.publish_at?new Date(form.publish_at).toISOString().slice(0,16):""} onChange={e=>setForm({...form,publish_at:e.target.value?new Date(e.target.value).toISOString():null})} className="mt-2 w-full rounded-xl border px-3 py-3"/><span className="mt-1 block text-xs font-normal text-slate-500">Jätä tyhjäksi julkaistaksesi heti, kun sivu on merkitty julkaistuksi.</span></label>
    </div>
    <div className="mt-4 flex flex-wrap gap-4 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={e=>setForm({...form,published:e.target.checked})}/> Julkaistu</label><label className="flex items-center gap-2"><input type="checkbox" checked={form.noindex} onChange={e=>setForm({...form,noindex:e.target.checked})}/> Älä indeksoi</label></div>
    {error&&<p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}{notice&&<p className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}
    <div className="mt-5 flex flex-wrap gap-3"><button disabled={busy} onClick={save} className="rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white disabled:opacity-50">{busy?"Tallennetaan…":"Tallenna sivu"}</button>{form.id&&<><Link target="_blank" href={`/admin/preview/pages/${encodeURIComponent(form.slug)}?locale=${encodeURIComponent(form.locale)}`} className="rounded-xl border px-5 py-3 font-semibold">Esikatsele</Link><button onClick={()=>remove(form)} className="rounded-xl border border-red-200 px-5 py-3 font-semibold text-red-700">Poista</button></>}</div>
    {form.id&&<details className="mt-6 rounded-xl border p-4"><summary className="cursor-pointer text-sm font-semibold">Versiohistoria ({revisions.length})</summary><div className="mt-3 space-y-2">{revisions.map(revision=><div key={revision.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 p-3"><span className="text-xs">{new Date(revision.created_at).toLocaleString("fi-FI")} · {revision.payload?.title||"Sivusisältö"}</span><button type="button" disabled={busy} onClick={()=>void restore(revision)} className="rounded-lg border bg-white px-3 py-2 text-xs font-semibold disabled:opacity-50">Palauta</button></div>)}{!revisions.length&&<p className="text-xs text-slate-500">Versioita ei vielä ole.</p>}</div></details>}
   </section>
  </div>
 </div></main>;
}
