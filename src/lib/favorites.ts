export type FavoriteItem = {
  id: string;
  title: string;
  href: string;
  location?: string;
  savedAt: number;
};

export const FAVORITES_STORAGE_KEY = "finland-experience:favorites:v1";
export const MAX_FAVORITES = 100;

function isSafeInternalHref(href: unknown): href is string {
  return typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && href.length <= 300;
}

export function parseFavorites(raw: string | null): FavoriteItem[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const items: FavoriteItem[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== "object") continue;
      const { id, title, href, location, savedAt } = entry as Partial<FavoriteItem>;
      if (typeof id !== "string" || !id.trim() || seen.has(id)) continue;
      if (typeof title !== "string" || !title.trim()) continue;
      if (!isSafeInternalHref(href)) continue;
      seen.add(id);
      items.push({
        id,
        title: title.trim().slice(0, 200),
        href,
        location: typeof location === "string" ? location.trim().slice(0, 200) || undefined : undefined,
        savedAt: typeof savedAt === "number" && Number.isFinite(savedAt) ? savedAt : 0,
      });
      if (items.length >= MAX_FAVORITES) break;
    }
    return items;
  } catch {
    return [];
  }
}

export function toggleFavorite(
  items: readonly FavoriteItem[],
  item: Omit<FavoriteItem, "savedAt">,
  now: number = Date.now(),
): FavoriteItem[] {
  if (items.some((entry) => entry.id === item.id)) {
    return items.filter((entry) => entry.id !== item.id);
  }
  if (!isSafeInternalHref(item.href) || !item.title.trim()) return [...items];
  return [{ ...item, title: item.title.trim().slice(0, 200), savedAt: now }, ...items].slice(0, MAX_FAVORITES);
}

export function readFavorites(): FavoriteItem[] {
  try {
    return parseFavorites(window.localStorage.getItem(FAVORITES_STORAGE_KEY));
  } catch {
    return [];
  }
}

export function writeFavorites(items: readonly FavoriteItem[]): void {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("finland-experience:favorites-changed"));
  } catch {
    // Private browsing / storage quota: favourites simply do not persist.
  }
}
