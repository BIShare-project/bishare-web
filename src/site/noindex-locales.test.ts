import { describe, expect, it } from "vitest";
import { renderHead } from "./layout/head";
import sitemap from "./sitemap";
import { NOINDEX_LOCALES } from "@/i18n/routing";
import { buildAlternates } from "@/i18n/metadata";

// The locales in NOINDEX_LOCALES stay readable but out of search: noindex in <head>, absent from the sitemap and hreflang.
describe("noindex locales", () => {
  const robots = (locale: string, page = {}) => renderHead({ title: "T", alternates: buildAlternates(locale, "/features"), ...page }, locale).match(/<meta name="robots" content="([^"]*)">/)?.[1];

  it("ask search engines not to index their pages, and keep links followed", () => {
    for (const l of NOINDEX_LOCALES) expect(robots(l)).toBe("noindex, follow");
    expect(robots("ja")).toBeUndefined();
    expect(robots("en")).toBeUndefined();
  });

  it("keep a page's own nofollow", () => {
    expect(robots("ar", { robots: { index: false, follow: false } })).toBe("noindex, nofollow");
  });

  it("are left out of hreflang and the sitemap", () => {
    const head = renderHead({ title: "T", alternates: buildAlternates("ja", "/features") }, "ja");
    expect(head).toContain('hreflang="ja"');
    for (const l of NOINDEX_LOCALES) {
      expect(head).not.toContain(`hreflang="${l}"`);
      for (const e of sitemap()) {
        expect(e.url).not.toMatch(new RegExp(`^https://bishare\\.app/${l}(/|$)`));
        expect(Object.keys(e.alternates?.languages ?? {})).not.toContain(l);
      }
    }
  });
});
