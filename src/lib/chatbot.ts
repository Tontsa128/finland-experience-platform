import type { AdvisorLanguage } from "./travel-advisor-search";

export interface ChatTurn { role: "user" | "assistant"; text: string }

const signals: Record<AdvisorLanguage, string[]> = {
  fi: ["mökki", "majoitus", "sauna", "ravintola", "haluan", "etsin", "missä", "mitä", "kahdelle", "perheelle", "tapahtuma", "kiitos", "rauhallinen", "lähellä"],
  en: ["cottage", "accommodation", "restaurant", "looking for", "where", "what", "for two", "family", "event", "quiet", "near", "please", "holiday"],
  es: ["cabaña", "alojamiento", "restaurante", "busco", "quiero", "dónde", "qué", "para dos", "familia", "evento", "tranquila", "cerca", "gracias", "vacaciones"],
  de: ["ferienhaus", "unterkunft", "restaurant", "suche", "ich möchte", "wo", "was", "für zwei", "familie", "veranstaltung", "ruhig", "in der nähe", "danke", "urlaub"],
};

/** Detect the language of a chat message; falls back to the page language. */
export function detectChatLanguage(text: string, fallback: AdvisorLanguage): AdvisorLanguage {
  const lower = ` ${text.toLowerCase()} `;
  let best: AdvisorLanguage = fallback;
  let bestScore = 0;
  (Object.keys(signals) as AdvisorLanguage[]).forEach((lang) => {
    const score = signals[lang].filter((word) => lower.includes(word)).length;
    if (score > bestScore) { bestScore = score; best = lang; }
  });
  return best;
}

const vaguePatterns = [
  /^(hei|moi|terve|hello|hi|hola|hallo|guten tag)[!. ]*$/i,
  /^(apua|help|ayuda|hilfe)[!. ]*$/i,
  /(suosittele|recommend|recomienda|empfehl).{0,20}(jotain|something|algo|etwas)/i,
  /^(mitä|what|qué|was).{0,30}(tekemistä|to do|hacer|unternehmen)/i,
  /^(loma|holiday|vacaciones|urlaub)[!. ]*$/i,
];

/** A request too vague to search: greetings or "recommend something". */
export function isVagueRequest(text: string, history: ChatTurn[]): boolean {
  if (history.some((turn) => turn.role === "user")) return false;
  const trimmed = text.trim();
  if (trimmed.split(/\s+/).length <= 2 && !/(sauna|mökki|cottage|cabaña|ferienhaus|ravintola|restaurant|restaurante|tapahtuma|event|evento|veranstaltung)/i.test(trimmed)) return true;
  return vaguePatterns.some((pattern) => pattern.test(trimmed));
}

export const clarifyingCopy: Record<AdvisorLanguage, { question: string; quickReplies: string[] }> = {
  fi: {
    question: "Mielelläni autan! Kerrotko vielä: etsitkö majoitusta, ravintolaa, elämystä vai tapahtumaa — ja mille alueelle (esim. Mathildedal, Teijo, Kemiönsaari) sekä kuinka monelle hengelle?",
    quickReplies: ["Mökki saunalla kahdelle", "Ravintola Mathildedalissa", "Perheaktiviteetit", "Tapahtumat"],
  },
  en: {
    question: "Happy to help! Could you tell me a bit more: are you looking for accommodation, a restaurant, an experience or an event — in which area (e.g. Mathildedal, Teijo, Kimitoön) and for how many people?",
    quickReplies: ["Cottage with sauna for two", "Restaurant in Mathildedal", "Family activities", "Events"],
  },
  es: {
    question: "¡Encantado de ayudarte! Cuéntame un poco más: ¿buscas alojamiento, un restaurante, una experiencia o un evento? ¿En qué zona (por ejemplo Mathildedal, Teijo o Kimitoön) y para cuántas personas?",
    quickReplies: ["Cabaña con sauna para dos", "Restaurante en Mathildedal", "Planes en familia", "Eventos"],
  },
  de: {
    question: "Gerne! Erzählen Sie mir noch kurz: Suchen Sie eine Unterkunft, ein Restaurant, ein Erlebnis oder eine Veranstaltung — in welcher Gegend (z. B. Mathildedal, Teijo, Kimitoön) und für wie viele Personen?",
    quickReplies: ["Ferienhaus mit Sauna für zwei", "Restaurant in Mathildedal", "Aktivitäten für Familien", "Veranstaltungen"],
  },
};

/** Combine earlier user turns with the new message so follow-ups keep context. */
export function buildContextQuery(history: ChatTurn[], question: string): string {
  const previous = history.filter((turn) => turn.role === "user").slice(-3).map((turn) => turn.text);
  return [...previous, question].join(" ").slice(0, 1200);
}

export function sanitizeHistory(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((turn): turn is ChatTurn =>
      !!turn && typeof turn === "object" &&
      ((turn as ChatTurn).role === "user" || (turn as ChatTurn).role === "assistant") &&
      typeof (turn as ChatTurn).text === "string")
    .slice(-10)
    .map((turn) => ({ role: turn.role, text: turn.text.slice(0, 600) }));
}
