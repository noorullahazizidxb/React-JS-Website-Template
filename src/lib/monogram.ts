/**
 * Up to two initials for a product title, for covers without an image or kit icon.
 * Uses the words before a subtitle separator ("CareerForge AI — Resume Builder" → "CA")
 * and keeps letters/digits only, so punctuation and symbols never become initials.
 */
export function monogram(title: string): string {
  const head = title.split(/\s[—–|:-]\s/)[0] ?? "";
  const initials = head
    .split(/\s+/)
    .map((word) => word.match(/[\p{L}\p{N}]/u)?.[0] ?? "")
    .filter(Boolean)
    .slice(0, 2)
    .join("");
  return initials.toUpperCase() || "•";
}
