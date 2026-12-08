import {
  article,
  Lead,
  Disclosure,
  articleMetadata,
  faqPageLd,
  webPageLd,
  methodsLd,
  ArticlePage,
  ArticleHead,
  HeroButtons,
  Art,
  H2,
  Section,
  QuickAnswer,
  Methods,
  TruthTable,
  Faq,
  Cta,
} from "@/ui/article";
import { NearbyEmbed } from "@/ui/nearby-embed";
import { breadcrumbLd } from "@/lib/breadcrumb-ld";

/**
 * "LocalSend alternative" — the SERP is AlternativeTo lists, a Hacker News
 * thread and vendor pages (PlainApp, MacDroid) that name tools without
 * saying why people leave LocalSend: it only works on one local network, and
 * discovery breaks on isolated or Public networks.
 *
 * This page explains what LocalSend does and where it stops, compares it with
 * BIShare side by side, ranks seven alternatives with details from their own
 * repositories and sites, and fixes the discovery problems.
 *
 * December 2026 (additive, the title stays): the top 3 for "localsend
 * alternative" became pages about LocalSend itself (an itsfoss news post, a
 * small blog) and a LocalSend vs PairDrop comparison, and Search Console shows
 * "localsend web", "localsend vs blip/warpinator/kde connect" and "apps like
 * localsend" around position 9. So the page gained a LocalSend-style sender
 * that runs in the browser (nothing installed on either side), a head-to-head
 * section, a no-install table row, LocalSend 1.18/1.19 facts and four FAQs.
 * Blip now ships an official Linux app (AUR, Nix, snap), which corrected
 * three claims.
 *
 * Content lives in the "localsendAlt" namespace, 13 locales. Bump
 * LAST_UPDATED when LocalSend or a listed tool changes how it reaches devices.
 */

const SLUG = "/localsend-alternative";
const NS = "localsendAlt";
const LAST_UPDATED = "2026-12-08";

const QUICK_ITEMS = ["0", "6", "1", "2", "3", "4", "5"] as const;
const LIMIT_ITEMS = ["0", "1", "2", "3"] as const;
const HEAD_ITEMS = ["0", "1", "2", "3"] as const;
const VERSUS_ITEMS = ["0", "1", "2", "3"] as const;
const ALT_ITEMS = ["0", "1", "2", "3", "4", "5", "6"] as const;
const CHOOSE_ITEMS = ["0", "1", "2", "3"] as const;
const STEP_ITEMS = ["0", "1", "2"] as const;
const FIX_ITEMS = ["0", "6", "1", "2", "3", "4", "5"] as const;
const SECURITY_ITEMS = ["0", "1", "2"] as const;
const FAQ_ITEMS = ["0", "10", "11", "12", "13", "14", "1", "2", "3", "4", "5", "6", "7", "8", "9"] as const;

/* Comparison truth table. Columns: BIShare · LocalSend · PairDrop ·
   KDE Connect · Blip · Warpinator. Conditions behind each cell are in
   table.note. */
const APPS = ["bishare", "localsend", "pairdrop", "kde", "blip", "warpinator"] as const;

const ROWS: Array<{ id: string; v: boolean[] }> = [
  // open source · other network · browser recipient · offline · iPhone app · no account · nothing installed on either side
  { id: "r0", v: [true, true, true, true, false, true] },
  { id: "r1", v: [true, false, true, false, true, false] },
  { id: "r2", v: [true, true, true, false, false, false] },
  { id: "r3", v: [true, true, false, true, false, true] },
  { id: "r4", v: [true, true, false, true, true, false] },
  { id: "r5", v: [true, true, true, true, false, true] },
  { id: "r6", v: [true, false, true, false, false, false] },
];

export const generateMetadata = articleMetadata(NS, SLUG);

export default async function LocalsendAltPage({ locale }: { locale: string }) {
  const a = await article(NS, SLUG, locale);
  const { t } = a;

  const listLd = methodsLd(a, ALT_ITEMS);

  const faqLd = faqPageLd(t, FAQ_ITEMS);

  const pageLd = webPageLd(a, LAST_UPDATED);

  return (
    <ArticlePage a={a} ld={[listLd, faqLd, pageLd, breadcrumbLd(SLUG, "LocalSend alternative")]}>
      {/* Hero */}
      <ArticleHead a={a} updated={LAST_UPDATED} />
      <Lead a={a} />
      <Disclosure a={a} />

      {/* A LocalSend-style transfer with nothing installed: the page itself
          sends. Started on a click, see NearbyEmbed. */}
      <section className="mt-8 rounded-xl border border-accent-blue/40 bg-card p-5 sm:p-6" aria-labelledby="try">
        <H2 id="try">{t("try.title")}</H2>
        <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{t("try.body")}</p>
        <NearbyEmbed
          labels={{
            start: t("try.start"),
            note: t("try.note"),
            full: t("try.full"),
            off: t("try.off"),
          }}
        />
      </section>

      {/* Quick answer */}
      <QuickAnswer a={a} items={QUICK_ITEMS} />
      <HeroButtons a={a} />
      <Art a={a} name="hero" height={630} className="mt-8" />
      {/* What LocalSend does and where it stops */}
      <Section a={a} id="limits" lead art={["reach", 600]} items={LIMIT_ITEMS} />

      {/* Side by side */}
      <Section a={a} id="versus" lead art={["versus", 600]} items={VERSUS_ITEMS} />

      {/* LocalSend against each tool people compare it with */}
      <Section a={a} id="head-to-head" name="head" lead items={HEAD_ITEMS} />

      {/* The alternatives */}
      <Section a={a} id="methods">
        <Methods a={a} items={ALT_ITEMS} />
      </Section>

      {/* Comparison table */}
      <Section a={a} id="glance" name="table">
        <TruthTable a={a} apps={APPS} rows={ROWS} min="min-w-[640px]" />
      </Section>

      {/* Pick by situation */}
      <Section a={a} id="choose" lead art={["choose", 600]} items={CHOOSE_ITEMS} />

      {/* Step by step */}
      <Section a={a} id="steps" items={STEP_ITEMS} />

      {/* Troubleshooting */}
      <Section a={a} id="fixes" items={FIX_ITEMS} />

      {/* Security */}
      <Section a={a} id="security" lead items={SECURITY_ITEMS} />

      {/* FAQ */}
      <Section a={a} id="faq">
        <Faq a={a} items={FAQ_ITEMS} />
      </Section>

      {/* CTA */}
      <Cta a={a} />
    </ArticlePage>
  );
}
