import Link from "next/link";
import type { Locale } from "@/types";
import { localized } from "@/lib/utils";

export function KimitoonKansakouluCategoryCard({locale,category}:{locale:Locale;category:"majoitus"|"ruoka"}) {
 const stay=category==="majoitus";
 const titleCopy=stay
  ? {fi:"Kansakoulu – majatalo vanhassa koulussa",en:"Kansakoulu – guesthouse in a former school",es:"Kansakoulu – alojamiento en una antigua escuela",de:"Kansakoulu – Gästehaus in einer alten Schule"}
  : {fi:"Kansakoulun ravintola – saariston makuja",en:"Kansakoulu Restaurant – flavours of the archipelago",es:"Restaurante Kansakoulu – sabores del archipiélago",de:"Restaurant Kansakoulu – Aromen des Archipels"};
 const title=localized(titleCopy,locale)??titleCopy.en;
 const descriptionCopy=stay
  ? {fi:"Persoonalliset huoneet, vanhan kansakoulun tunnelma ja rauhallinen tukikohta saaristomatkalle. Tutustu huonetyyppeihin ja yhteisiin pesutiloihin.",en:"Individual rooms, historic schoolhouse character and a peaceful base for exploring the islands. Discover room types and shared facilities.",es:"Habitaciones con personalidad, ambiente histórico y una base tranquila para descubrir el archipiélago. Conoce los tipos de habitación y los baños compartidos.", de: "Individuelle Zimmer, historischer Schulhaus-Charakter und eine ruhige Basis für die Inseln. Entdecken Sie Zimmertypen und gemeinsame Einrichtungen."}
  : {fi:"Tutustu ravintolaan, lähiruokaan, juhlasaliin, kahvilaan ja terasseihin. Tarkista päivän ruokalista ja aukiolo suoraan ravintolalta.",en:"Explore the restaurant, local food, function hall, café and terraces. Check today's menu and opening hours directly with the restaurant.",es:"Descubre el restaurante, los productos locales, el salón de celebraciones, la cafetería y las terrazas. Consulta directamente el menú y los horarios.", de: "Entdecken Sie Restaurant, regionale Küche, Festsaal, Café und Terrassen. Prüfen Sie Tagesmenü und Öffnungszeiten direkt beim Restaurant."};
 const description=localized(descriptionCopy,locale)??descriptionCopy.en;
 const href="/"+locale+"/destinations/kemionsaari/kohde/"+(stay?"kansakoulu":"kansakoulu-ravintola");
 return <article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
  <Link href={href} className="block">
   {stay ? (
    <div className="relative h-64 overflow-hidden bg-stone-100">
     <img
      src="/images/providers/kansakoulu-majatalo.svg"
      alt={locale==="fi"?"Majatalo Kansakoulun vanha koulurakennus Västanfjärdissä":locale==="es"?"Antigua escuela del alojamiento Kansakoulu en Västanfjärd":locale==="de"?"Das alte Schulgebäude des Gästehauses Kansakoulu in Västanfjärd":"The former schoolhouse of Kansakoulu guesthouse in Västanfjärd"}
      loading="eager"
      decoding="async"
      className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
     />
     <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-12">
      <span className="text-xs font-bold uppercase tracking-[.22em] text-white">{locale==="fi"?"Majatalo vanhassa koulussa":locale==="es"?"Alojamiento en una antigua escuela":locale==="de"?"Gästehaus in einer ehemaligen Schule":"Guesthouse in a former school"}</span>
     </div>
    </div>
   ) : (
    <div className="grid h-64 grid-cols-2 overflow-hidden bg-stone-100">
     <img src="/images/providers/kansakoulu-ravintola.svg" alt={locale==="fi"?"Kansakoulun ravintolan noutopöytä ja kala-annoksia":locale==="es"?"Bufé del restaurante Kansakoulu con platos de pescado":locale==="de"?"Buffet des Restaurants Kansakoulu mit Fischgerichten":"The Kansakoulu restaurant buffet with fish dishes"} loading="eager" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"/>
     <img src="/images/providers/kansakoulu-lahiruoka.svg" alt={locale==="fi"?"Kori tuoreita kanttarelleja Kansakoulun lähiruoasta":locale==="es"?"Una cesta de rebozuelos frescos de Kansakoulu":locale==="de"?"Ein Korb frischer Pfifferlinge im Kansakoulu":"A basket of fresh chanterelles at Kansakoulu"} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"/>
    </div>
   )}
   <div className="p-6"><p className="text-xs font-bold uppercase tracking-[.18em] text-brand-700">Västanfjärd · Kemiönsaari</p><h2 className="mt-2 font-display text-2xl font-bold text-brand-950">{title}</h2><p className="mt-3 leading-7 text-slate-600">{description}</p><span className="mt-5 inline-flex text-sm font-bold text-brand-800">{locale==="fi"?"Tutustu palveluntarjoajaan":locale==="es"?"Descubrir el establecimiento":locale==="de"?"Diesen Anbieter entdecken":"Explore this provider"} →</span>
   </div>
  </Link>
 </article>;
}
