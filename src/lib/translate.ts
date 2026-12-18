import type { Locale } from "@/types";

/**
 * Server-side translation for CMS content.
 *
 * Provider order:
 * 1. OpenAI, when OPENAI_API_KEY is configured (best quality, paid).
 * 2. MyMemory free API, no key required (rate-limited; suitable for the
 *    small volumes of CMS banner/page texts). Set MYMEMORY_EMAIL to raise
 *    the free daily quota.
 *
 * Results are cached in memory per server instance so re-saving the same
 * text does not consume quota.
 */

export type TranslationContext = "travel" | "seo" | "button" | "general";

const cache = new Map<string, string>();
const MAX_CACHE_ENTRIES = 500;

function cacheKey(source: string, target: string, text: string) {
  return `${source}|${target}|${text}`;
}

function remember(key: string, value: string) {
  if (cache.size >= MAX_CACHE_ENTRIES) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
  cache.set(key, value);
}

const LANGUAGE_NAMES: Record<string, string> = {
  fi: "Finnish",
  en: "English",
  es: "European Spanish",
  de: "German",
  sv: "Swedish",
  fr: "French",
  it: "Italian",
  zh: "Simplified Chinese",
  ja: "Japanese",
};

async function translateWithOpenAI(
  text: string,
  source: Locale,
  targets: Locale[],
  context: TranslationContext,
): Promise<Record<string, string>> {
  const model = process.env.OPENAI_TRANSLATION_MODEL || "gpt-5.6-luna";
  const fields = targets.map((target) => `"${target}"`).join(", ");
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      instructions: [
        "You are the professional translator for a premium Finland travel website.",
        `Translate ${LANGUAGE_NAMES[source] || source} source content into: ${targets.map((t) => `${LANGUAGE_NAMES[t] || t} (${t})`).join(", ")}.`,
        "Preserve facts, meaning, tone and calls to action. Never invent amenities, prices, locations or claims.",
        "Keep destination names such as Finland, Naantali, Mathildedal, Turku, Hanko and Åland/Ahvenanmaa as proper names when appropriate.",
        context === "button" ? "This is a short UI/CTA label: keep translations concise." : "",
        context === "seo" ? "This is SEO content: keep important destination terms natural and descriptive without keyword stuffing." : "",
        `Return ONLY valid JSON with exactly these string fields: ${fields}.`,
      ].filter(Boolean).join("\n"),
      input: text,
    }),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error?.message || "Käännöspalvelu epäonnistui.");
  let raw = data?.output_text;
  if (!raw && Array.isArray(data?.output)) {
    raw = data.output.flatMap((item: { content?: Array<{ text?: string }> }) => item?.content || [])
      .map((item: { text?: string }) => item?.text || "").join("");
  }
  if (!raw) throw new Error("Käännösmalli ei palauttanut tekstiä.");
  const cleaned = String(raw).replace(/^```json\s*/i, "").replace(/\s*```$/, "").trim();
  const parsed = JSON.parse(cleaned) as Record<string, unknown>;
  const result: Record<string, string> = {};
  for (const target of targets) {
    const value = parsed[target];
    if (typeof value !== "string" || !value.trim()) {
      throw new Error(`Käännöksestä puuttuu kieli: ${target}.`);
    }
    result[target] = value.trim();
  }
  return result;
}

function splitIntoChunks(text: string, maxLength = 450): string[] {
  if (text.length <= maxLength) return [text];
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (sentence.length > maxLength) {
      if (current) chunks.push(current);
      for (let i = 0; i < sentence.length; i += maxLength) {
        chunks.push(sentence.slice(i, i + maxLength));
      }
      current = "";
    } else if ((current + " " + sentence).trim().length > maxLength) {
      chunks.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function translateChunkWithMyMemory(chunk: string, source: string, target: string): Promise<string> {
  const params = new URLSearchParams({ q: chunk, langpair: `${source}|${target}` });
  const email = (process.env.MYMEMORY_CONTACT_EMAIL || process.env.MYMEMORY_EMAIL)?.trim();
  if (email) params.set("de", email);
  const response = await fetch(`https://api.mymemory.translated.net/get?${params.toString()}`, {
    headers: { Accept: "application/json" },
  });
  const data = await response.json().catch(() => null);
  const translated = data?.responseData?.translatedText;
  if (!response.ok || Number(data?.responseStatus) !== 200 || data?.quotaFinished === true ||
      typeof translated !== "string" || !translated.trim()) {
    throw new Error("Ilmainen käännöspalvelu ei vastannut. Yritä hetken kuluttua uudelleen.");
  }
  if (/MYMEMORY WARNING|QUERY LENGTH LIMIT|YOU USED ALL AVAILABLE FREE TRANSLATIONS/i.test(translated)) {
    throw new Error("Ilmaisen käännöspalvelun päiväraja on täynnä. Yritä huomenna tai lisää OPENAI_API_KEY Verceliin.");
  }
  return translated.trim();
}

async function translateWithMyMemory(
  text: string,
  source: Locale,
  targets: Locale[],
): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  for (const target of targets) {
    const chunks = splitIntoChunks(text);
    const translatedChunks: string[] = [];
    for (const chunk of chunks) {
      translatedChunks.push(await translateChunkWithMyMemory(chunk, source, target));
    }
    result[target] = translatedChunks.join(" ");
  }
  return result;
}

export async function translateText(input: {
  text: string;
  sourceLocale?: Locale;
  targetLocales: Locale[];
  context?: TranslationContext;
}): Promise<{ translations: Record<string, string>; provider: "openai" | "mymemory" | "cache" }> {
  const text = input.text.trim();
  const source = input.sourceLocale ?? "fi";
  const targets = Array.from(new Set(input.targetLocales)).filter((target) => target !== source);
  if (!text || !targets.length) return { translations: {}, provider: "cache" };

  const translations: Record<string, string> = {};
  const missing: Locale[] = [];
  for (const target of targets) {
    const cached = cache.get(cacheKey(source, target, text));
    if (cached) translations[target] = cached;
    else missing.push(target);
  }
  if (!missing.length) return { translations, provider: "cache" };

  let provider: "openai" | "mymemory" = "mymemory";
  let fresh: Record<string, string>;
  if (process.env.OPENAI_API_KEY) {
    try {
      fresh = await translateWithOpenAI(text, source, missing, input.context ?? "travel");
      provider = "openai";
    } catch {
      // Fall back to the free provider instead of failing the CMS save.
      fresh = await translateWithMyMemory(text, source, missing);
    }
  } else {
    fresh = await translateWithMyMemory(text, source, missing);
  }

  for (const [target, value] of Object.entries(fresh)) {
    translations[target] = value;
    remember(cacheKey(source, target, text), value);
  }
  return { translations, provider };
}
