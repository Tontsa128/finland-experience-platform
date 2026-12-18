import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";
import { locales, isLocale } from "@/lib/locales";
import { translateText, type TranslationContext } from "@/lib/translate";
import type { Locale } from "@/types";

type Body = {
  text?: string;
  context?: TranslationContext;
  sourceLocale?: string;
  targetLocales?: string[];
};

/**
 * Translates CMS text into the other site locales.
 * Backward compatible: without targetLocales it returns english/spanish/german
 * fields as before, plus a generic `translations` map keyed by locale code.
 * Works without a paid API key (free MyMemory fallback); OPENAI_API_KEY
 * upgrades quality automatically when configured.
 */
export async function POST(request: Request) {
  try {
    await requireAdmin(["SUPER_ADMIN", "ADMIN", "CONTENT_MANAGER", "EDITOR"]);
    const body = (await request.json()) as Body;
    const text = body.text?.trim();
    if (!text) return NextResponse.json({ error: "Käännettävä teksti puuttuu." }, { status: 400 });

    const sourceLocale: Locale = isLocale(body.sourceLocale) ? body.sourceLocale : "fi";
    const requested = Array.isArray(body.targetLocales)
      ? body.targetLocales.filter(isLocale)
      : locales.filter((locale) => locale !== sourceLocale);
    const targetLocales = requested.filter((locale) => locale !== sourceLocale);
    if (!targetLocales.length) {
      return NextResponse.json({ error: "Kohdekieliä ei valittu." }, { status: 400 });
    }

    const { translations, provider } = await translateText({
      text,
      sourceLocale,
      targetLocales,
      context: body.context || "travel",
    });

    return NextResponse.json({
      translations,
      english: translations.en || "",
      spanish: translations.es || "",
      german: translations.de || "",
      provider,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Käännös epäonnistui.";
    const unauthorized = message === "UNAUTHORIZED" || message === "FORBIDDEN";
    return NextResponse.json(
      { error: unauthorized ? "Kirjaudu sisään hallintaan." : message },
      { status: unauthorized ? 401 : 500 },
    );
  }
}
