import { C, frame, text, logo, card, phone, beam } from "./kit.mjs";

export const ns = "videoIphoneAndroid";

/* A play triangle in a rounded square: the video riding the beam. */
const clip = (cx, cy, col) => `
  <rect x="${cx - 34}" y="${cy - 24}" width="68" height="48" rx="10" fill="#0f1e36" stroke="${col}" stroke-width="3"/>
  <path d="M${cx - 9} ${cy - 12} L${cx + 13} ${cy} L${cx - 9} ${cy + 12} Z" fill="${col}"/>`;

export const images = {
  hero: {
    w: 1200, h: 630,
    draw: (L) => frame(1200, 630, `
      ${logo(600, 44)}
      ${phone(250, 130, { kind: "iphone", label: L.left })}
      ${phone(805, 130, { kind: "android", accent: C.green, label: L.right })}
      ${beam(420, 780, 265)}
      ${clip(600, 220, C.blue)}
      ${text(600, 540, L.title, { size: 46, weight: 680, fill: "#ffffff", fit: 1080 })}
      ${text(600, 588, L.sub, { size: 23, fill: C.sub, fit: 1060 })}
    `),
  },

  /* What the Android phone ends up with, route by route: three that shrink
     or convert the clip, four that hand over the original. */
  arrive: {
    mirror: true,
    w: 1200, h: 760,
    draw: (L) => {
      const rows = [
        { r: L.r0, g: L.g0, col: C.red, ink: C.redInk },
        { r: L.r1, g: L.g1, col: C.red, ink: C.redInk },
        { r: L.r2, g: L.g2, col: C.amber, ink: C.amberInk },
        { r: L.r3, g: L.g3, col: C.green, ink: C.greenInk },
        { r: L.r4, g: L.g4, col: C.green, ink: C.greenInk },
        { r: L.r5, g: L.g5, col: C.green, ink: C.greenInk },
        { r: L.r6, g: L.g6, col: C.green, ink: C.greenInk },
      ];
      const y0 = 176, rowH = 74;
      return frame(1200, 760, `
        ${text(600, 64, L.title, { size: 34, weight: 660, fit: 1080 })}
        ${text(600, 102, L.sub, { size: 19, fill: C.sub, fit: 1080 })}
        ${text(330, 150, L.colRoute, { size: 17, weight: 600, fill: C.dim, fit: 500 })}
        ${text(880, 150, L.colGets, { size: 17, weight: 600, fill: C.dim, fit: 480 })}
        ${rows.map((row, n) => {
          const y = y0 + n * rowH;
          return `${card(60, y, 1080, 62, { stroke: C.line })}
            <circle cx="96" cy="${y + 31}" r="9" fill="${row.col}"/>
            ${text(340, y + 38, row.r, { size: 20, weight: 620, fill: "#ffffff", fit: 440 })}
            <path d="M600 ${y + 31} H650" stroke="${row.col}" stroke-width="3"/>
            <path d="M640 ${y + 22} L652 ${y + 31} L640 ${y + 40}" stroke="${row.col}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            ${text(890, y + 38, row.g, { size: 20, weight: 640, fill: row.ink, fit: 460 })}`;
        }).join("")}
        ${text(600, 736, L.foot, { size: 15, fill: C.dim, fit: 1080 })}
      `);
    },
  },

  /* Yes/no ladder: listed phone, same Wi-Fi, far away; then the chat rule. */
  decide: {
    mirror: true,
    w: 1200, h: 800,
    draw: (L) => {
      const steps = [
        { q: L.q1, a: L.a1, color: C.blue },
        { q: L.q2, a: L.a2, color: C.green },
        { q: L.q3, a: L.a3, color: C.amber },
      ];
      const rowH = 170, y0 = 140;
      return frame(1200, 800, `
        ${text(600, 64, L.title, { size: 34, weight: 660, fit: 1080 })}
        ${text(600, 102, L.sub, { size: 19, fill: C.sub, fit: 1080 })}
        ${steps.map((st, n) => {
          const y = y0 + n * rowH;
          return `${card(60, y, 520, 110, { stroke: C.line })}
            ${text(320, y + 62, st.q, { size: 21, weight: 640, fill: "#ffffff", wrap: [470, 2] })}
            <path d="M590 ${y + 55} H700" stroke="${st.color}" stroke-width="3"/>
            <path d="M690 ${y + 45} L702 ${y + 55} L690 ${y + 65}" stroke="${st.color}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            ${text(645, y + 42, L.yes, { size: 16, weight: 700, fill: st.color, fit: 100 })}
            ${card(714, y, 426, 110, { stroke: st.color, fill: "#0f1e36" })}
            ${text(927, y + 62, st.a, { size: 20, weight: 640, fill: "#ffffff", wrap: [390, 2] })}
            <path d="M320 ${y + 112} V${y + rowH - 4}" stroke="${C.dim}" stroke-width="3"/>
            <path d="M310 ${y + rowH - 14} L320 ${y + rowH - 2} L330 ${y + rowH - 14}" stroke="${C.dim}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            ${text(352, y + 146, L.no, { size: 16, weight: 700, fill: C.dim, anchor: "start", fit: 120 })}`;
        }).join("")}
        ${card(60, y0 + 3 * rowH, 1080, 110, { stroke: C.blue, fill: "#0f1e36" })}
        ${text(600, y0 + 3 * rowH + 62, L.a4, { size: 21, weight: 640, fill: "#ffffff", wrap: [1000, 2] })}
      `);
    },
  },
};
