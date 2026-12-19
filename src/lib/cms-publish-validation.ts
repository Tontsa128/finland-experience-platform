/**
 * Publish pre-checks for CMS content. Pure and dependency-free so they can be
 * unit tested without Supabase credentials and reused by every admin route.
 *
 * Drafts are never blocked: editors may save incomplete work. Only content
 * that is about to become public must have complete translations and image
 * URLs that cannot be broken by construction (malformed, non-HTTPS external,
 * protocol-relative or whitespace-padded values).
 */

export type CmsPublishStatus = "draft" | "published" | "archived" | undefined;

export type CmsPublishInput = {
  status?: CmsPublishStatus;
  /** Image URLs that will be rendered publicly (hero image, gallery, ...). */
  imageUrls?: readonly (string | null | undefined)[];
  /** True when the item has at least one attached media record. */
  hasMedia?: boolean;
  /** Per-locale field values, e.g. { fi: { name, shortDescription }, ... }. */
  translations?: Record<string, Record<string, string | null | undefined> | undefined>;
  /** Fields that must be non-empty in every required locale before publishing. */
  requiredFields?: readonly string[];
  /** Locales that must be complete. Defaults to the CMS locales fi/es/en. */
  requiredLocales?: readonly string[];
  /** Locales that are nice to have; missing ones become warnings, not errors. */
  optionalLocales?: readonly string[];
};

export type CmsPublishResult = { errors: string[]; warnings: string[] };

const IMAGE_EXTENSION = /\.(?:jpe?g|png|webp|avif|svg|gif)(?:\?.*)?$/i;

/** Returns a problem description, or null when the image URL is publishable. */
export function imageUrlProblem(value: string): string | null {
  const candidate = value.trim();
  if (!candidate) return "is empty";
  if (candidate !== value) return "has leading or trailing whitespace";
  if (/\s/.test(candidate)) return "contains whitespace";
  if (candidate.startsWith("//")) return "is protocol-relative; use a full https:// URL";
  if (candidate.startsWith("/")) {
    if (candidate.includes("..")) return "contains a parent-directory segment";
    if (!IMAGE_EXTENSION.test(candidate)) return "does not point to an image file";
    return null;
  }
  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return "is not a valid URL";
  }
  if (url.protocol === "http:") return "uses http:// instead of https://";
  if (url.protocol !== "https:") return `uses the unsupported ${url.protocol} scheme`;
  if (!url.hostname.includes(".")) return "has no valid host name";
  return null;
}

export function validateCmsPublish(input: CmsPublishInput): CmsPublishResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  if (input.status !== "published") return { errors, warnings };

  const requiredLocales = input.requiredLocales ?? ["fi", "es", "en"];
  const optionalLocales = input.optionalLocales ?? ["de"];
  const requiredFields = input.requiredFields ?? [];

  for (const locale of requiredLocales) {
    const translation = input.translations?.[locale];
    for (const field of requiredFields) {
      if (!translation?.[field]?.trim()) {
        errors.push(`${locale} ${field} is required before publishing`);
      }
    }
  }
  for (const locale of optionalLocales) {
    const translation = input.translations?.[locale];
    const missing = requiredFields.filter((field) => !translation?.[field]?.trim());
    if (missing.length) {
      warnings.push(`${locale} translation is incomplete (${missing.join(", ")}); the English text will be shown instead`);
    }
  }

  const imageUrls = (input.imageUrls ?? []).filter(
    (value): value is string => typeof value === "string" && value.trim().length > 0,
  );
  for (const imageUrl of imageUrls) {
    const problem = imageUrlProblem(imageUrl);
    if (problem) errors.push(`image URL "${imageUrl.trim().slice(0, 120)}" ${problem}`);
  }
  if (!imageUrls.length && !input.hasMedia) {
    warnings.push("no image is attached; a generic fallback image will be shown");
  }

  return { errors, warnings };
}
