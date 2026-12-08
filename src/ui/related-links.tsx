import { getTranslations } from "@/i18n/translate";
import { Link } from "@/ui/link";
import { ArrowUpRight } from "@/ui/icons";

/**
 * Contextual cross-links between the SEO landing pages. Each page previously
 * linked only to /download + /how-it-works, leaving the 14 landing pages with
 * no sibling interlinking (and 6 of them orphaned). This block interlinks them
 * into topic clusters so link equity flows between related guides and every
 * page has inbound internal links. Labels come from the "related" namespace.
 */

// slug (without leading slash) → curated related siblings.
const CLUSTER: Record<string, string[]> = {
  "airdrop-for-windows": ["airdrop-not-working", "airdrop-alternative", "airdrop-online", "share-files-mac-to-windows", "transfer-files-iphone-to-pc", "transfer-photos-from-iphone-to-pc"],
  "airdrop-for-android": ["how-to-airdrop", "airdrop-alternative", "airdrop-for-windows", "send-files-iphone-to-android", "send-video-iphone-to-android", "nearby-share-alternative", "android-file-transfer-mac"],
  "airdrop-alternative": ["airdrop-not-working", "airdrop-online", "airdrop-for-windows", "airdrop-for-android", "send-files-iphone-to-android", "best-file-sharing-app", "localsend-alternative"],
  "wetransfer-alternative": ["send-large-files", "firefox-send-alternative", "smash-alternative", "share-files-without-account"],
  "snapdrop-alternative": ["sharedrop-alternative", "airdrop-online", "localsend-alternative", "nearby-share-alternative", "best-file-sharing-app", "wormhole-alternative", "shareit-alternative"],
  "sharedrop-alternative": ["snapdrop-alternative", "airdrop-online", "nearby-share-alternative", "shareit-alternative", "wetransfer-alternative"],
  "nearby-share-alternative": ["airdrop-for-android", "shareit-alternative", "snapdrop-alternative", "airdrop-alternative", "android-file-transfer-mac"],
  "shareit-alternative": ["nearby-share-alternative", "airdrop-for-android", "send-anywhere-alternative", "sharedrop-alternative"],
  "send-files-iphone-to-android": ["send-video-iphone-to-android", "send-files-android-to-iphone", "airdrop-alternative", "airdrop-for-android", "transfer-files-pc-to-phone"],
  "send-video-iphone-to-android": ["send-files-iphone-to-android", "airdrop-for-android", "send-large-files", "airdrop-online", "send-files-android-to-iphone"],
  "send-files-android-to-iphone": ["send-files-iphone-to-android", "airdrop-for-android", "nearby-share-alternative", "airdrop-alternative", "transfer-files-to-ipad"],
  "transfer-files-pc-to-phone": ["transfer-files-phone-to-pc", "share-files-mac-to-windows", "send-large-files", "airdrop-for-windows", "transfer-files-to-ipad"],
  "transfer-files-phone-to-pc": ["transfer-files-iphone-to-pc", "android-file-transfer-mac", "transfer-photos-from-iphone-to-pc", "airdrop-for-windows", "transfer-files-pc-to-phone", "share-files-mac-to-windows", "wifi-file-transfer"],
  "share-files-mac-to-windows": ["transfer-files-between-computers", "airdrop-for-windows", "transfer-files-pc-to-phone", "android-file-transfer-mac", "send-large-files"],
  "send-large-files": ["wetransfer-alternative", "send-files-without-internet", "encrypted-file-transfer", "share-files-without-account"],
  // New: encrypted / competitor pages.
  "firefox-send-alternative": ["encrypted-file-transfer", "send-anywhere-alternative", "wormhole-alternative", "wetransfer-alternative"],
  "encrypted-file-transfer": ["share-files-without-account", "send-files-without-internet", "firefox-send-alternative", "send-large-files"],
  "send-anywhere-alternative": ["shareit-alternative", "nearby-share-alternative", "wetransfer-alternative", "firefox-send-alternative"],
  "share-files-without-account": ["encrypted-file-transfer", "wetransfer-alternative", "send-large-files", "firefox-send-alternative"],
  "smash-alternative": ["wetransfer-alternative", "send-large-files", "wormhole-alternative", "firefox-send-alternative"],
  "wormhole-alternative": ["firefox-send-alternative", "encrypted-file-transfer", "snapdrop-alternative", "wetransfer-alternative"],
  "clipboard-sync": ["transfer-files-phone-to-pc", "transfer-files-pc-to-phone", "localsend-alternative", "best-file-sharing-app"],
  "send-files-without-internet": ["wifi-file-transfer", "encrypted-file-transfer", "airdrop-for-android", "share-files-without-account", "send-large-files"],
  // Over Wi-Fi: a tool page like /airdrop-online, next to the offline and computer guides.
  "wifi-file-transfer": ["send-files-without-internet", "airdrop-online", "transfer-files-phone-to-pc", "transfer-files-between-computers", "localsend-alternative", "send-large-files"],
  // Best-of guide + LocalSend cluster.
  // Photo, troubleshooting, and desktop↔desktop pages.
  "transfer-photos-from-iphone-to-pc": ["transfer-files-iphone-to-pc", "transfer-files-phone-to-pc", "airdrop-for-windows", "send-files-iphone-to-android", "send-large-files"],
  // Any file, not only photos: the twin of the photos page.
  "transfer-files-iphone-to-pc": ["transfer-photos-from-iphone-to-pc", "airdrop-for-windows", "transfer-files-phone-to-pc", "transfer-files-pc-to-phone", "wifi-file-transfer", "send-large-files", "transfer-files-to-ipad"],
  // Android and a Mac: Google's own app is gone, so it sits with the other cross-platform pairs.
  "android-file-transfer-mac": ["share-files-mac-to-windows", "transfer-files-phone-to-pc", "airdrop-for-android", "nearby-share-alternative", "localsend-alternative", "wifi-file-transfer", "send-large-files"],
  // Into the iPad: where a file lands decides the route, so it sits with the iPhone, PC-to-phone and AirDrop guides.
  "transfer-files-to-ipad": ["transfer-files-iphone-to-pc", "transfer-files-pc-to-phone", "how-to-airdrop", "send-files-android-to-iphone", "wifi-file-transfer", "send-large-files"],
  "airdrop-not-working": ["how-to-airdrop", "airdrop-alternative", "airdrop-for-windows", "airdrop-for-android", "send-files-iphone-to-android"],
  // The how-to: teaches AirDrop itself, then hands over to the pages for what it cannot reach.
  "how-to-airdrop": ["airdrop-not-working", "airdrop-for-android", "airdrop-for-windows", "airdrop-alternative", "airdrop-online"],
  // The browser version: a tool page first, so it sits next to the pages people arrive from.
  "airdrop-online": ["airdrop-alternative", "how-to-airdrop", "airdrop-for-windows", "airdrop-for-android", "snapdrop-alternative", "sharedrop-alternative", "send-files-without-internet", "wifi-file-transfer"],
  "transfer-files-between-computers": ["share-files-mac-to-windows", "transfer-files-pc-to-phone", "send-large-files", "send-files-without-internet", "wifi-file-transfer"],
  pricing: ["send-large-files", "wetransfer-alternative", "smash-alternative", "best-file-sharing-app"],
  "best-file-sharing-app": ["localsend-alternative", "airdrop-for-windows", "airdrop-alternative", "snapdrop-alternative", "wetransfer-alternative"],
  "localsend-alternative": ["snapdrop-alternative", "airdrop-for-windows", "nearby-share-alternative", "best-file-sharing-app", "send-files-without-internet"],
};

export async function RelatedLinks({ current }: { current: string }) {
  const t = await getTranslations("related");
  // Callers are inconsistent: the individually-built landing pages pass
  // "/airdrop-for-windows" while older callers passed a bare slug. The map
  // is keyed by bare slug, so a leading slash silently missed every lookup and
  // this whole block — cluster links AND the Transfer/Rooms CTA — rendered
  // nothing on 19 pages across all 13 locales. Normalize instead of trusting
  // the caller.
  const siblings = CLUSTER[current.replace(/^\//, "")] ?? [];
  if (siblings.length === 0) return null;

  return (
    <section className="mt-16 border-t border-border pt-10">
      {/* The instant path: every landing page offers the web app before
          asking for a download — send in the browser, or open a room. */}
      <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {t("tryHeading")}
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <Link
          href="/transfer"
          className="group flex items-center justify-between gap-3 rounded-xl border border-accent-blue/40 bg-card px-4 py-3.5 hover:border-accent-blue hover:bg-background-raised"
        >
          <span className="text-sm font-semibold">{t("tryTransfer")}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-blue" />
        </Link>
        <Link
          href="/rooms"
          className="group flex items-center justify-between gap-3 rounded-xl border border-accent-blue/40 bg-card px-4 py-3.5 hover:border-accent-blue hover:bg-background-raised"
        >
          <span className="text-sm font-semibold">{t("tryRooms")}</span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-accent-blue" />
        </Link>
      </div>

      <h2 className="mt-10 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {t("heading")}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {siblings.map((slug) => (
          <li key={slug}>
            <Link
              href={`/${slug}`}
              className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3.5 hover:border-border-strong hover:bg-background-raised"
            >
              <span className="text-sm font-medium">{t(`links.${slug}`)}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent-blue" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
