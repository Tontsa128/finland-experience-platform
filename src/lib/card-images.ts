import { photoLibrary } from "@/lib/photo-library";

// Topic-matched imagery for white content cards. Every image comes from the
// credited photo library (see /photo-credits); generic themes use the
// credited homepage hero photos.
//
// Place names are matched BEFORE generic themes: "Naantali harbour event"
// must show Naantali's own harbour, not Mathildedal's (the generic harbour
// rule), and "Helsinki harbour" must not fall through to Mathildedal either.
const rules: [RegExp, string][] = [
  // Places first.
  [/moomin|muumi/i, photoLibrary.naantaliOldTown],
  [/naantali/i, photoLibrary.naantaliHarbour],
  [/mathildedal/i, photoLibrary.mathildedalHarbour],
  [/porvoo/i, photoLibrary.porvoo],
  [/turku|aura/i, photoLibrary.turkuAura],
  [/hanko/i, photoLibrary.hankoRegattaBeach],
  [/åland|aland|ahvenanmaa/i, photoLibrary.aland],
  [/helsinki/i, photoLibrary.helsinkiHarbour],
  [/tampere/i, photoLibrary.tampereTammerkoski],
  [/loviisa/i, photoLibrary.loviisaWoodenHouses],
  [/hamina/i, photoLibrary.hamina],
  // Generic themes.
  [/sauna|löyly|bastu/i, photoLibrary.saunaTraditionalSmoke],
  [/beach|rant|playa|strand|swim|uinti|baño|baden/i, photoLibrary.hankoRegattaBeach],
  [/cycl|pyörä|bicic|radfahr|bike/i, photoLibrary.archipelagoCycling],
  [/sail|purje|vela|segel|boat|vene|barco|boot|ferry|lautta|kayak|melonta|sup|paddle/i, "/images/hero/marina.svg"],
  [/food|ruoka|gastronom|essen|café|cafe|kahvila|restaurant|ravintola|market|tori/i, "/images/hero/food.svg"],
  [/cottage|mökki|cabaña|ferienhaus|stay|majoitus|alojamiento|unterkunft|accommodation|hotel/i, "/images/hero/cabin.svg"],
  [/castle|linna|castillo|schloss|museum|museo|history|historia|geschichte|old town|vanhakaupunki|casco antiguo|altstadt|cathedral|tuomiokirkko|catedral|dom\b/i, photoLibrary.turkuCastle],
  [/viking|viikinki|vikingo|wikinger/i, photoLibrary.rosalaVikingCentre],
  [/lighthouse|majakka|faro|leuchtturm/i, photoLibrary.bengtskarLighthouse],
  [/harbour|harbor|satama|puerto|hafen|marina/i, photoLibrary.mathildedalHarbour],
  [/design|boutique|putiikki|tienda|laden|shop|ostokset/i, photoLibrary.matildanKesakauppa],
  [/theatre|teatteri|teatro|theater|event|tapahtuma|evento|veranstaltung|christmas|joulu|navidad|weihnacht/i, photoLibrary.mathildedalChristmas],
  [/fish|kalast|pesca|angeln/i, photoLibrary.sarkisaloFishing],
  [/ironworks|ruukki|herrería|hütte|industrial/i, photoLibrary.dalsbrukIronworks],
  [/nature|luonto|naturaleza|natur|forest|metsä|bosque|wald|trail|polku|sendero|weg|hiking|vaellus|park|puisto|parque/i, photoLibrary.teijoNationalPark],
  [/archipelago|saaristo|archipiélago|schären|island|saari|isla|insel|sea|meri|mar\b|meer|coast|rannikko|costa|küste/i, "/images/hero/archipelago.svg"],
];

export function cardImageFor(topic: string): string {
  const text = topic.toLowerCase();
  for (const [pattern, image] of rules) if (pattern.test(text)) return image;
  return "/images/hero/archipelago.svg";
}
