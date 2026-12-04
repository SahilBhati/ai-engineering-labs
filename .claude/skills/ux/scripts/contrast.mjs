#!/usr/bin/env node
// Measured color checks for a page's tokens, so the Color score never rests on a
// downscaled screenshot. Reads hex custom properties from the light :root block and
// the :root[data-theme="dark"] block of a .css or .html file.
// Usage: node contrast.mjs path/to/page.html [more files...]
// Exit code 1 if any check fails.
import { readFileSync } from "node:fs";

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const tokens = (block) =>
  Object.fromEntries([...block.matchAll(/--([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\b/g)].map((m) => [m[1], m[2].toLowerCase()]));

// Standard thresholds cite WCAG 2.2; "house" thresholds are our own heuristics, tune them.
const CHECKS = [
  ["ink", "surface", 4.5, "text (WCAG 1.4.3)"],
  ["ink", "bg", 4.5, "text (WCAG 1.4.3)"],
  ["muted", "surface", 4.5, "text (WCAG 1.4.3)"],
  ["muted", "bg", 4.5, "text (WCAG 1.4.3)"],
  ["link", "surface", 4.5, "link text (WCAG 1.4.3)"],
  ["link", "bg", 4.5, "link text (WCAG 1.4.3)"],
  ["accent", "surface", 3, "diagram marks (WCAG 1.4.11)"],
  ["line-strong", "surface", 3, "control edges: inputs, slider tracks (WCAG 1.4.11)"],
  ["line-strong", "bg", 3, "control edges: inputs, slider tracks (WCAG 1.4.11)"],
  ["line", "surface", 1.4, "dividers and card edges (house)"],
  ["line", "bg", 1.4, "card edges on the page (house)"],
];

let failed = 0;
for (const file of process.argv.slice(2)) {
  const src = readFileSync(file, "utf8");
  const light = tokens(src.match(/:root\s*\{[^}]*\}/)?.[0] ?? "");
  const dark = { ...light, ...tokens(src.match(/:root\[data-theme="dark"\]\s*\{[^}]*\}/)?.[0] ?? "") };
  console.log(`\n${file}`);
  for (const [theme, t] of [["light", light], ["dark", dark]]) {
    for (const [fg, bg, min, why] of CHECKS) {
      if (!t[fg] || !t[bg]) {
        if (fg === "line-strong" && bg === "surface") { failed++; console.log(`  FAIL ${theme.padEnd(5)} --line-strong missing: control edges need their own token at ≥ 3:1 (WCAG 1.4.11)`); }
        continue;
      }
      // A layer is separated by its border or by a lightness step; either is enough.
      if (fg === "line" && bg === "bg" && ratio(t.surface, t.bg) >= 1.15) { console.log(`  pass ${theme.padEnd(5)} --surface on --bg  ${ratio(t.surface, t.bg).toFixed(2)} (min 1.15)  layer step instead of a border (house)`); continue; }
      const r = ratio(t[fg], t[bg]);
      const ok = +r.toFixed(2) >= min;
      if (!ok) failed++;
      console.log(`  ${ok ? "pass" : "FAIL"} ${theme.padEnd(5)} --${fg} on --${bg}  ${r.toFixed(2)} (min ${min})  ${why}`);
    }
  }
}
process.exit(failed ? 1 : 0);
