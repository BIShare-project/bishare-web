/**
 * Locale routing for the site (bishare.app / (site)).
 *
 * Order matters: `en` is the default and renders WITHOUT a URL prefix
 * (localePrefix "as-needed" → "/features"); every other locale is prefixed
 * ("/id/features", "/ar/features", …). `ar` is right-to-left (see the
 * per-locale <html dir> in src/site/layout/document.tsx).
 */
export const routing = {
  locales: [
    "en", // default — no URL prefix
    "id",
    "es",
    "fr",
    "de",
    "pt-BR",
    "ru",
    "ar", // RTL
    "hi",
    "ja",
    "ko",
    "zh-Hans",
    "zh-Hant",
  ],
  defaultLocale: "en",
} as const;

export type Locale = (typeof routing.locales)[number];

/**
 * Locales whose pages stay on the site for readers but ask search engines not
 * to index them: they carry `noindex, follow`, and are left out of the sitemap
 * and of every hreflang set.
 *
 * December 2026: Google demoted the whole site on 15 Dec. In the 90 days before,
 * 45 of 49 Arabic, 44 of 49 Hindi and 37 of 49 Korean pages earned fewer than 3
 * clicks each (archive/seo/seo-audit-2026-12-19.md in the project folder). Pages
 * nobody reads from search count against the site as a whole, so these three
 * locales leave the index first. Take a locale out of this set to index it again.
 */
export const NOINDEX_LOCALES: ReadonlySet<string> = new Set(["ar", "hi", "ko"]);

/** The locales search engines are asked to index, in routing order. */
export const INDEXED_LOCALES: readonly Locale[] = routing.locales.filter((l) => !NOINDEX_LOCALES.has(l));

/** Locales that render right-to-left. */
export const RTL_LOCALES = new Set<string>(["ar"]);

export function dirForLocale(locale: string): "rtl" | "ltr" {
  return RTL_LOCALES.has(locale) ? "rtl" : "ltr";
}
