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
 * "How to send video from iPhone to Android": the video queries that
 * /send-files-iphone-to-android collected at positions 7 to 10 (about 70% of
 * that page's impressions, Search Console, Sep to Dec 2026). The SERP is a
 * Reddit thread, android.com's Quick Share page, a Facebook group post,
 * YouTube, and two vendor pages of about 1,400 words (Aiseesoft, AirDroid)
 * that still say AirDrop cannot reach Android and never mention RCS. Searches
 * in Portuguese, Russian and Indonesian add "without losing quality".
 *
 * So this page is about what arrives: which routes re-encode a clip, which
 * hand over a file the phone plays badly (HEVC above Android's guaranteed
 * level, Dolby Vision HDR), and the routes that keep the original. It carries
 * the Nearby sender like /airdrop-online. One fact found while writing it:
 * Safari gives a page a "compatible" (H.264, often smaller) copy of a video
 * picked from the photo library, and the original only through Choose File
 * (WebKit WKFileUploadPanel.mm), so the steps go through the Files app.
 *
 * Content lives in the "videoIphoneAndroid" namespace, 13 locales. Bump
 * LAST_UPDATED when the Quick Share phone list or the WhatsApp limits are
 * re-checked.
 */

const SLUG = "/send-video-iphone-to-android";
const NS = "videoIphoneAndroid";
const LAST_UPDATED = "2026-12-08";

const QUICK_ITEMS = ["0", "1", "2", "3", "4", "5"] as const;
const BLURRY_ITEMS = ["0", "1", "2", "3", "4", "5"] as const;
const METHOD_ITEMS = ["0", "1", "2", "3", "4", "5", "6"] as const;
const STEP_ITEMS = ["0", "1", "2", "3", "4"] as const;
const SETTING_ITEMS = ["0", "1", "2"] as const;
const SPECIAL_ITEMS = ["0", "1", "2", "3"] as const;
const FIX_ITEMS = ["0", "1", "2", "3", "4"] as const;
const FAQ_ITEMS = ["0", "1", "2", "11", "3", "4", "5", "6", "7", "8", "9", "10"] as const;

/* Columns: BIShare (page or link) · AirDrop to Quick Share · iCloud Link ·
   Google Photos · WhatsApp document · text message. The conditions behind
   each tick are spelled out in table.note. */
const APPS = ["bishare", "quickshare", "icloud", "photos", "whatsapp", "messages"] as const;

const ROWS: Array<{ id: string; v: boolean[] }> = [
  // original arrives · any Android · nothing to install · apart · no account
  { id: "r0", v: [true, true, true, true, true, false] },
  { id: "r1", v: [true, false, true, true, true, true] },
  { id: "r2", v: [true, true, true, false, false, true] },
  { id: "r3", v: [true, false, true, true, true, true] },
  { id: "r4", v: [true, true, false, false, false, true] },
];

export const generateMetadata = articleMetadata(NS, SLUG);

export default async function VideoIphoneAndroidPage({ locale }: { locale: string }) {
  const a = await article(NS, SLUG, locale);
  const { t } = a;

  const listLd = methodsLd(a, METHOD_ITEMS);
  const faqLd = faqPageLd(t, FAQ_ITEMS);
  const pageLd = webPageLd(a, LAST_UPDATED);

  return (
    <ArticlePage a={a} ld={[listLd, faqLd, pageLd, breadcrumbLd(SLUG, "Send video from iPhone to Android")]}>
      {/* Hero */}
      <ArticleHead a={a} updated={LAST_UPDATED} />
      <Lead a={a} />
      <Disclosure a={a} />

      {/* The sender itself, first. Started on a click, see NearbyEmbed. */}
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

      {/* Why the video looks worse */}
      <Section a={a} id="why-blurry" name="blurry" lead art={["arrive", 760]} items={BLURRY_ITEMS} />

      {/* The routes that keep the original */}
      <Section a={a} id="routes" name="methods">
        <Art a={a} name="decide" height={800} />
        <Methods a={a} items={METHOD_ITEMS} />
      </Section>

      {/* Comparison */}
      <Section a={a} id="compare" name="table">
        <TruthTable a={a} apps={APPS} rows={ROWS} min="min-w-[680px]" />
      </Section>

      {/* From this page, step by step */}
      <Section a={a} id="steps" items={STEP_ITEMS} />

      {/* Camera settings */}
      <Section a={a} id="settings" lead items={SETTING_ITEMS} />

      {/* Live Photos, HDR and the rest */}
      <Section a={a} id="special" lead items={SPECIAL_ITEMS} />

      {/* Troubleshooting */}
      <Section a={a} id="fixes" items={FIX_ITEMS} />

      {/* FAQ */}
      <Section a={a} id="faq">
        <Faq a={a} items={FAQ_ITEMS} />
      </Section>

      {/* CTA */}
      <Cta a={a} />
    </ArticlePage>
  );
}
