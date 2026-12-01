// Renders the app icon / splash / Play store graphics from the Ledger wallet logo.
import sharp from "sharp";
import { mkdirSync } from "node:fs";
const TEAL = "#115e59", TEAL_LIGHT = "#f0fdfa", STONE = "#f5f5f4";
const wallet = (stroke) => `<g fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/>
  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></g>`;
// glyph of `size` px centred in a WxH canvas
const glyph = (W, H, size, stroke) =>
  `<g transform="translate(${(W - size) / 2} ${(H - size) / 2}) scale(${size / 24})">${wallet(stroke)}</g>`;
const svg = (W, H, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${body}</svg>`);
const png = (buf, out) => sharp(buf).png().toFile(out);
mkdirSync("assets", { recursive: true }); mkdirSync("store", { recursive: true });
await Promise.all([
  png(svg(1024, 1024, `<rect width="1024" height="1024" fill="${TEAL}"/>${glyph(1024, 1024, 560, TEAL_LIGHT)}`), "assets/icon-only.png"),
  png(svg(1024, 1024, glyph(1024, 1024, 420, TEAL_LIGHT)), "assets/icon-foreground.png"), // inside adaptive safe zone
  png(svg(1024, 1024, `<rect width="1024" height="1024" fill="${TEAL}"/>`), "assets/icon-background.png"),
  png(svg(2732, 2732, `<rect width="2732" height="2732" fill="${STONE}"/><rect x="1110" y="1110" width="512" height="512" rx="112" fill="${TEAL}"/>${glyph(2732, 2732, 300, TEAL_LIGHT)}`), "assets/splash.png"),
  png(svg(2732, 2732, `<rect width="2732" height="2732" fill="#1c1917"/><rect x="1110" y="1110" width="512" height="512" rx="112" fill="${TEAL}"/>${glyph(2732, 2732, 300, TEAL_LIGHT)}`), "assets/splash-dark.png"),
  png(svg(512, 512, `<rect width="512" height="512" fill="${TEAL}"/>${glyph(512, 512, 280, TEAL_LIGHT)}`), "store/play-icon-512.png"),
  png(svg(1024, 500, `<rect width="1024" height="500" fill="${TEAL}"/>
    <g transform="translate(90 190) scale(${120 / 24})">${wallet(TEAL_LIGHT)}</g>
    <text x="250" y="250" font-family="Helvetica, Arial, sans-serif" font-size="68" font-weight="700" fill="${TEAL_LIGHT}">Budget Manager</text>
    <text x="252" y="305" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#99f6e4">Income, expenses, savings — month by month</text>`), "store/feature-graphic-1024x500.png"),
]);
console.log("icons written");
