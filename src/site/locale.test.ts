import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { siteLocale } from "./locale";

const ORIGIN = "https://bishare.app";

interface Answer { status: number; location: string | null; cookie: string | null; link: string | null }

function ours(path: string, headers: Record<string, string>): Answer {
  const request = new Request(ORIGIN + path, { headers });
  const a = siteLocale(request);
  if (!a) return { status: 200, location: null, cookie: null, link: null };
  if (a instanceof Response) return { status: a.status, location: a.headers.get("location"), cookie: a.headers.get("set-cookie"), link: a.headers.get("link") };
  return { status: 200, location: null, cookie: a.headers.get("set-cookie"), link: a.headers.get("link") };
}

// What the site answered before it was written in Hono, for every combination below (recorded 2026-11-23): a digest of
// the answers per path.
// Re-recorded 2026-12-19 when ar, hi and ko left the hreflang Link header (NOINDEX_LOCALES in routing.ts): status,
// redirect and cookie stayed identical for every path and combination; only the Link header changed.
const RECORDED: Record<string, string> = {
  "/": "c8140659980c4270",
  "/airdrop-for-windows": "0a19e203af724c38",
  "/airdrop-for-windows?a=1&b=%20x": "a4272f78845d5b10",
  "/id": "b167487d2954cd6b",
  "/id/airdrop-for-windows": "6f11e8c551bedffd",
  "/zh-Hant/airdrop-for-windows?x=1": "c7f88003cfaff665",
  "/pt-BR": "0a297f2a42c6821a",
  "/en": "29021a2f916e49be",
  "/en/features?x=1": "9a25da8c6f1eb496",
  "/EN/features": "a6ce829d4a375a87",
  "/ID/features": "78cfc79ae369032f",
  "/Id": "fd3aa3c3d6e77faf",
  "/pt-br/features": "494fc78f7d7f9bc9",
  "/zh-hans": "5892a0f7d45095e9",
  "/zh-Hans-x": "7b5a3bf4fabebbba",
  "/idx/features": "94f284a336f025ce",
  "/does-not-exist": "26f63e374b89f106",
  "/id/does-not-exist": "2c95608ec32c0fd7",
  "/%5Cevil.com": "d4d1883614b726a2",
  "/en/%5Cevil.com": "2853115cae412ce3",
  "/en/%09/evil.com": "22a174871bee08fb",
  "/%69d/features": "0f500be73fcdd432",
  "/id%2Ffeatures": "4b700aa6d88767f3",
  "/%E0%A4%A": "e24bc33ab3f85158",
  "/features%2F": "f7f4c9ffc208115d",
  "/a%20b": "147a2c409f5f6b24",
  "/ja/%E7%B4%84": "b06daeb7ab43da75",
  "/constructor": "32eb8bfe9e4bd0ab"
};

const LANGS = [null, "", "*", "en", "en-US,en;q=0.9", "id", "id-ID,id;q=0.9,en;q=0.8", "pt", "pt-PT", "pt-BR,pt", "zh", "zh-CN", "zh-TW,zh;q=0.9", "zh-HK", "zh-Hant-TW", "xx", "xx,fr;q=0.5", "ar-EG", "ms", "nb-NO", "de-CH;q=0", "en;q=0.1,ja;q=0.9", "garbage;;q=", "ja,ko,*;q=0.1"];
const COOKIES = [null, "NEXT_LOCALE=en", "NEXT_LOCALE=id", "NEXT_LOCALE=zh-Hant", "NEXT_LOCALE=xx", "NEXT_LOCALE=", "NEXT_LOCALE", "a=b; NEXT_LOCALE=de", "NEXT_LOCALE=%E0%A4%A", "NEXT_LOCALE=pt%2DBR", "NEXT_LOCALE=fr; NEXT_LOCALE=ja"];
const DESTS = [null, "document", "empty"];
const PATHS = ["/", "/airdrop-for-windows", "/airdrop-for-windows?a=1&b=%20x", "/id", "/id/airdrop-for-windows", "/zh-Hant/airdrop-for-windows?x=1", "/pt-BR", "/en", "/en/features?x=1", "/EN/features", "/ID/features", "/Id", "/pt-br/features", "/zh-hans", "/zh-Hans-x", "/idx/features", "/does-not-exist", "/id/does-not-exist", "/%5Cevil.com", "/en/%5Cevil.com", "/en/%09/evil.com", "/%69d/features", "/id%2Ffeatures", "/%E0%A4%A", "/features%2F", "/a%20b", "/ja/%E7%B4%84", "/constructor"];

describe("siteLocale", () => {
  it.each(PATHS)("answers %s as it always has, whatever the languages, cookie and kind of request", (path) => {
    const digest = createHash("sha256");
    for (const lang of LANGS) for (const cookie of COOKIES) for (const dest of DESTS) {
      const headers: Record<string, string> = { host: "bishare.app" };
      if (lang !== null) headers["accept-language"] = lang;
      if (cookie !== null) headers.cookie = cookie;
      if (dest !== null) headers["sec-fetch-dest"] = dest;
      digest.update(JSON.stringify(ours(path, headers)));
    }
    expect(digest.digest("hex").slice(0, 16)).toBe(RECORDED[path]);
  });

  // Read from bishare.app on 2026-11-23.
  it.each([
    ["/", { "accept-language": "id" }, 307, "/id", null],
    ["/", { "accept-language": "id", cookie: "NEXT_LOCALE=en" }, 200, null, null],
    ["/", { cookie: "NEXT_LOCALE=id" }, 307, "/id", null],
    ["/", { "accept-language": "zh-TW,zh;q=0.9" }, 307, "/zh-Hant", null],
    ["/", {}, 200, null, "NEXT_LOCALE=en; Path=/; SameSite=lax"],
    ["/airdrop-for-windows?a=1&b=2", { "accept-language": "de" }, 307, "/de/airdrop-for-windows?a=1&b=2", null],
    ["/id/airdrop-for-windows", { cookie: "NEXT_LOCALE=de" }, 200, null, "NEXT_LOCALE=id; Path=/; SameSite=lax"],
  ] as const)("answers %s with %j as production does", (path, headers, status, location, cookie) => {
    expect(ours(path, { ...headers } as Record<string, string>)).toMatchObject({ status, location, cookie });
  });
});
