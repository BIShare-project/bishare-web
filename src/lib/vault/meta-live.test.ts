import { describe, expect, it } from "vitest";
import { metaFromJson, metaToJson, type ObjectMeta } from "./crypto";

const file: ObjectMeta = {
  kind: "file",
  name: "IMG_4821.HEIC",
  parent: null,
  mtimeMs: 1_728_000_000_123,
  size: 3,
  mime: "image/heic",
  fileKey: new Uint8Array(32).fill(1),
  hash: new Uint8Array(32).fill(2),
};

describe("Live Photo group in sealed metadata (VAULT-SPEC \"Live Photos\")", () => {
  it("is written last as lg and read back", () => {
    const json = metaToJson({ ...file, liveGroup: "3f2a-Live_1" });
    expect(json.endsWith(',"lg":"3f2a-Live_1"}')).toBe(true);
    expect(metaFromJson(json).liveGroup).toBe("3f2a-Live_1");
  });

  it("survives a rename or a move, which re-seal what was read", () => {
    const read = metaFromJson(metaToJson({ ...file, liveGroup: "g1" }));
    const renamed = metaFromJson(metaToJson({ ...read, name: "Holiday.HEIC", parent: null }));
    expect(renamed.liveGroup).toBe("g1");
  });

  it("is refused by a writer when malformed, dropped by a reader", () => {
    expect(() => metaToJson({ ...file, liveGroup: "a b" })).toThrow();
    const odd = metaToJson(file).replace(/}$/, ',"lg":"no spaces allowed"}');
    expect(metaFromJson(odd).liveGroup).toBeUndefined();
    expect(metaFromJson(metaToJson(file)).liveGroup).toBeUndefined();
  });

  it("is never written for a folder", () => {
    const dir: ObjectMeta = { kind: "dir", name: "Camera", parent: null, mtimeMs: 1, liveGroup: "g" };
    expect(metaToJson(dir)).toBe('{"v":1,"k":"dir","n":"Camera","p":null,"m":1}');
  });
});
