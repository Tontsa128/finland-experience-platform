"use client";

import { FormEvent, useState } from "react";
import { Loader2, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const form = new FormData(event.currentTarget);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          message: form.get("message"),
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || t("error"));

      setSent(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-narrow py-16">
      <div className="max-w-2xl">
        <h1 className="section-title">{t("title")}</h1>
        <p className="section-subtitle mt-3">{t("subtitle")}</p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="space-y-5 text-slate-600">
          <p className="flex gap-3">
            <MapPin className="shrink-0" />
            Finland
          </p>
          <div className="rounded-2xl bg-brand-50 p-5 text-sm leading-relaxed text-brand-900">
            {t("providerNote")}
          </div>
        </div>

        <form
          onSubmit={submit}
          className="space-y-4 rounded-2xl border bg-white p-6 shadow-soft"
        >
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-slate-700">{t("name")}</label>
            <input id="contact-name" name="name" required maxLength={100} autoComplete="name" className="w-full rounded-xl border px-4 py-3" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-slate-700">{t("email")}</label>
            <input id="contact-email" name="email" required type="email" maxLength={254} autoComplete="email" className="w-full rounded-xl border px-4 py-3" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-slate-700">{t("message")}</label>
            <textarea id="contact-message" name="message" required minLength={5} maxLength={5000} rows={6} className="w-full rounded-xl border px-4 py-3" />
          </div>
          {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
          {sent && <p role="status" className="text-sm font-medium text-emerald-700">{t("success")}</p>}
          <button
            type="submit"
            disabled={loading || sent}
            className="btn-primary flex w-full items-center justify-center gap-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {sent ? t("success") : t("send")}
          </button>
        </form>
      </div>
    </div>
  );
}
