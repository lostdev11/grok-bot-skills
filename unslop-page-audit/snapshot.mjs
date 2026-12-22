#!/usr/bin/env node
// snapshot.mjs - read-only screenshots + objective style metrics for a live URL or local HTML file.
// Part of unslop-page-audit. Inspired by the snapshot step in unslop by Damir Sokolovsky (https://github.com/heydamir/unslop, CC BY 4.0). Adapted.
// usage: node snapshot.mjs <url|file> <outDir> [--name home] [--widths 390,1280] [--click <selector>] [--reduced-motion] [--dark|--light]
// --dark / --light: emulate prefers-color-scheme (default: no override).
// --click: optional selector clicked once (first match, ignored if absent) to dismiss a first-visit gate/cookie banner. Local throwaway browser only.
// Needs playwright-core (npm i playwright-core) and a Chrome/Chromium (CHROME_PATH, or a system install).
import { createRequire } from "node:module";
import { existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { pathToFileURL, fileURLToPath } from "node:url";

const argv = process.argv.slice(2);
const flag = (n) => argv.includes("--" + n);
const opt = (n, d) => { const i = argv.indexOf("--" + n); return i >= 0 ? argv[i + 1] : d; };
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && ["--name", "--widths", "--click"].includes(argv[i - 1])));
const [src, outDir] = pos;
if (!src || !outDir) { console.error("usage: node snapshot.mjs <url|file> <outDir> [--name home] [--widths 390,1280] [--click <selector>] [--reduced-motion] [--dark|--light]"); process.exit(1); }
const name = opt("name", "page");
const widths = opt("widths", "390,1280").split(",").map(Number).filter(Boolean);
const target = statSync(src, { throwIfNoEntry: false })?.isFile() ? pathToFileURL(resolve(src)).href : src;
if (!/^[a-z][a-z\d+.-]*:/i.test(target)) { console.error("not a URL or file: " + src); process.exit(1); }
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
async function kit() {
  for (const base of [process.cwd(), here]) for (const n of ["playwright-core", "playwright"]) {
    try { return createRequire(join(base, "package.json"))(n); } catch {}
  }
  console.error("Playwright missing. Run: npm i playwright-core (uses your installed Chrome)"); process.exit(1);
}
const chrome = [process.env.CHROME_PATH, "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].find((p) => p && existsSync(p));
const { chromium } = await kit();
const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});

// Runs inside the page. Returns raw counts; the skill decides what they mean.
function measure() {
  const px = (v) => parseFloat(v) || 0;
  const rgb = (s) => { const m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[ ,\/]+/).map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p[3] ?? 1 }; };
  const hsl = ({ r, g, b }) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return { h: 0, s: 0, l }; const s = d / (1 - Math.abs(2 * l - 1)); let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return { h: (h * 60 + 360) % 360, s, l }; };
  const lum = ({ r, g, b }) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  // Effective background behind an element: nearest ancestor with an opaque background, else the canvas (html/body), else white (browser default).
  const canvasBg = (() => { for (const e of [document.body, document.documentElement]) { const c = e && rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return { r: 255, g: 255, b: 255, a: 1 }; })();
  const bgOf = (el) => { for (let e = el; e; e = e.parentElement) { const c = rgb(getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return canvasBg; };
  const vis = (el, cs, r) => cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity > 0 && r.width > 1 && r.height > 1;
  const M = { elements: 0, decorEls: 0, textEls: 0, fonts: {}, weights: {}, sizes: {}, minFontPx: 99, tinyText: 0, upperTracked: 0, upperAny: 0,
    heavyText: 0, glowShadows: 0, glowSamples: [], textShadows: 0, gradientBg: 0, gradientText: 0, cornerBrackets: 0, bracketSamples: [], exactColors: {}, tinySamples: [], headingGradientSamples: [], saturatedFrames: 0, saturatedFrameSamples: [],
    hueBuckets: {}, emoji: 0, emojiSamples: [], pills: 0, radii: {}, offGrid4: 0, oddSpacing: 0, spacingValues: 0, oddTop: {}, lowContrast: 0, lowContrastSamples: [],
    smallTapTargets: 0, tapSamples: [], overflowX: false, infiniteAnims: [], transitionAll: 0, hasReducedMotionCss: false, h1: 0,
    exclaim: 0, hype: [], greeting: false, trailingPeriodLabels: 0, imgsNoAlt: 0, buttonsNoName: 0, focusOutlineNone: 0 };
  const hype = /(supercharge|seamless(ly)?|unlock|revolution|game[- ]?chang|magic|next[- ]gen|cutting[- ]edge|powered by ai|ai-powered)/i;
  const all = [...document.body.querySelectorAll("*")].slice(0, 5000);
  const top = (o, n = 5) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
  M.overflowX = document.documentElement.scrollWidth > window.innerWidth + 1;
  M.h1 = document.querySelectorAll("h1").length;
  for (const el of all) {
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (!vis(el, cs, r)) continue;
    M.elements++;
    const decor = !!el.closest('[aria-hidden="true"]');
    if (decor) { M.decorEls++; }
    const own0 = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();
    const fs = px(cs.fontSize), fw = +cs.fontWeight;
    const own = decor ? "" : own0;
    if (own) {
      M.textEls++;
      const fam = cs.fontFamily.split(",")[0].replace(/["']/g, "").trim();
      M.fonts[fam] = (M.fonts[fam] || 0) + 1; M.weights[fw] = (M.weights[fw] || 0) + 1;
      const sz = Math.round(fs); M.sizes[sz] = (M.sizes[sz] || 0) + 1;
      if (fs < M.minFontPx) M.minFontPx = fs;
      if (fs < 11) { M.tinyText++; if (M.tinySamples.length < 8) M.tinySamples.push(own.slice(0, 18) + "@" + fs + "px"); }
      if (fw >= 800) M.heavyText++;
      if (cs.textTransform === "uppercase" || own === own.toUpperCase() && /[A-Z]{3}/.test(own)) { M.upperAny++; if (px(cs.letterSpacing) > 0.3) M.upperTracked++; }
      if (/\p{Extended_Pictographic}/u.test(own.replace(/[\u00a9\u00ae\u2122\u2192\u2190\u2191\u2193]/g, ""))) { M.emoji++; if (M.emojiSamples.length < 6) M.emojiSamples.push(own.slice(0, 30)); }
      if (/!/.test(own) && own.length < 120) M.exclaim++;
      const h = own.match(hype); if (h && M.hype.length < 6) M.hype.push(h[0]);
      if (/welcome back|hey,? \w+!|good (morning|evening)/i.test(own)) M.greeting = true;
      if (own.length < 40 && /\.$/.test(own) && !/\.\s\S/.test(own) && el.matches("button,a,label,h1,h2,h3,h4,th,[role=tab]")) M.trailingPeriodLabels++;
      const fg = rgb(cs.color), bg = bgOf(el);
      if (fg && fg.a > 0.1) { const L1 = lum(fg), L2 = lum(bg), cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05), big = fs >= 24 || (fs >= 18.66 && fw >= 700);
        if (cr < (big ? 3 : 4.5)) { M.lowContrast++; if (M.lowContrastSamples.length < 5) M.lowContrastSamples.push(own.slice(0, 24) + " " + cr.toFixed(1) + ":1"); } }
    }
    for (const sh of [cs.boxShadow]) if (sh && sh !== "none") { const m = [...sh.matchAll(/rgba?\([^)]+\)\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/g)];
      for (const x of m) { const c = rgb(x[0]); if (c && c.a > 0.04 && px(x[3]) >= 8 && hsl(c).s > 0.5 && hsl(c).l > 0.25) { M.glowShadows++; if (M.glowSamples.length < 5) M.glowSamples.push((el.className?.toString?.() || el.tagName).slice(0, 40)); break; } } }
    if (cs.textShadow !== "none") M.textShadows++;
    if (/gradient/.test(cs.backgroundImage)) { M.gradientBg++; if ((cs.webkitBackgroundClip || cs.backgroundClip) === "text") { M.gradientText++; if (M.headingGradientSamples.length < 3) M.headingGradientSamples.push(own.slice(0, 24)); } }
    if (/all/.test(cs.transitionProperty) && px(cs.transitionDuration) > 0) M.transitionAll++;
    for (const side of ["Top", "Right", "Bottom", "Left"]) { if (px(cs["border" + side + "Width"]) >= 1 && cs["border" + side + "Style"] !== "none") { const c = rgb(cs["border" + side + "Color"]); if (c && c.a > 0.3) { const k = hsl(c); if (k.s > 0.7 && k.l > 0.4 && k.l < 0.75) { M.saturatedFrames++; if (M.saturatedFrameSamples.length < 4) M.saturatedFrameSamples.push((el.className?.toString?.() || el.tagName).slice(0, 40)); } } break; } }
    for (const pe of ["::before", "::after"]) { const p = getComputedStyle(el, pe); if (p.content === "none" || p.content === "normal") continue; const bigGradients = (p.backgroundImage.match(/linear-gradient/g) || []).length; if (bigGradients >= 4 || (px(p.borderTopWidth) + px(p.borderLeftWidth) > 0 && px(p.width) <= 28 && px(p.height) <= 28 && px(p.width) > 0)) { M.cornerBrackets++; if (M.bracketSamples.length < 3) M.bracketSamples.push((el.className?.toString?.() || el.tagName).slice(0, 40)); } }
    for (const prop of ["color", "backgroundColor", "borderTopColor"]) { const c = rgb(cs[prop]); if (!c || c.a < 0.5) continue; const k = hsl(c); if (k.s > 0.55 && k.l > 0.25 && k.l < 0.88) { const hx = "#" + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join(""); M.exactColors[hx] = (M.exactColors[hx] || 0) + 1; const b = Math.round(k.h / 30) % 12 * 30; M.hueBuckets[b] = (M.hueBuckets[b] || 0) + 1; } }
    const br = px(cs.borderTopLeftRadius); if (br > 0) { M.radii[Math.round(br)] = (M.radii[Math.round(br)] || 0) + 1; if (br >= Math.min(r.height, r.width) / 2 - 1 && r.height < 80 && br >= 8) M.pills++; }
    for (const p of ["paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "rowGap", "columnGap"]) { const v = px(cs[p]); if (v > 0) { M.spacingValues++; if (v % 4 > 0.01 && v % 4 < 3.99) M.offGrid4++; if (v % 2 > 0.01 && v % 2 < 1.99) { M.oddSpacing++; const k = Math.round(v * 10) / 10 + "px"; M.oddTop[k] = (M.oddTop[k] || 0) + 1; } } }
    if (el.matches("a[href],button,[role=button],[role=tab],input,select,textarea") && r.top < window.innerHeight * 6 && (r.height < 40 || r.width < 40) && !(el.matches("a") && el.closest("p,li") && r.height > 0 && own.length > 30)) { M.smallTapTargets++; if (M.tapSamples.length < 5) M.tapSamples.push((own || el.getAttribute("aria-label") || el.tagName).slice(0, 20) + " " + Math.round(r.width) + "x" + Math.round(r.height)); }
    if (el.tagName === "IMG" && el.getAttribute("alt") === null) M.imgsNoAlt++;
    if (el.matches("button,[role=button]") && !(el.textContent.trim() || el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title"))) M.buttonsNoName++;
  }
  try { for (const a of document.getAnimations()) { const t = a.effect?.getComputedTiming?.(); if (t && t.iterations === Infinity && a.playState === "running") M.infiniteAnims.push(a.animationName || a.constructor.name); } } catch {}
  M.infiniteAnims = top(M.infiniteAnims.reduce((o, k) => ((o[k] = (o[k] || 0) + 1), o), {}), 6);
  for (const ss of document.styleSheets) { try { for (const rule of ss.cssRules) if (rule.media && /prefers-reduced-motion/.test(rule.conditionText || rule.media.mediaText)) M.hasReducedMotionCss = true; } catch {} }
  M.fonts = top(M.fonts, 5); M.weights = top(M.weights, 6); M.sizes = top(M.sizes, 8); M.radii = top(M.radii, 5); M.hueBuckets = top(M.hueBuckets, 6); M.exactColors = top(M.exactColors, 10); M.oddTop = top(M.oddTop, 6);
  M.distinctSizes = Object.keys(M.sizes).length;
  if (M.minFontPx === 99) M.minFontPx = null;
  return M;
}

const results = {};
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : 800 }, deviceScaleFactor: 1, hasTouch: w < 600,
    colorScheme: flag("dark") ? "dark" : flag("light") ? "light" : "no-preference", reducedMotion: flag("reduced-motion") ? "reduce" : "no-preference" });
  const page = await ctx.newPage();
  try { await page.goto(target, { waitUntil: "load", timeout: 45000 }); } catch (e) { console.error("goto warning:", e.message.split("\n")[0]); }
  try { await page.waitForLoadState("networkidle", { timeout: 8000 }); } catch {}
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(2000);
  if (opt("click")) { try { await page.locator(opt("click")).first().click({ timeout: 3000 }); await page.waitForTimeout(2000); } catch {} }
  await page.evaluate(async () => { const root = document.scrollingElement; for (let i = 0; i < 12 && root.scrollTop + innerHeight < root.scrollHeight; i++) { scrollBy(0, innerHeight); await new Promise((r) => setTimeout(r, 200)); } scrollTo(0, 0); });
  await page.waitForTimeout(500);
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.screenshot({ path: join(outDir, name + "-" + w + "-top.png") });
  await page.screenshot({ path: join(outDir, name + "-" + w + "-full.png"), fullPage: true, clip: { x: 0, y: 0, width: w, height: Math.min(h, 7000) } });
  const m = await page.evaluate(measure);
  m.pageHeight = h; m.title = await page.title();
  results[w] = m;
  await ctx.close();
}
await browser.close();
writeFileSync(join(outDir, name + ".metrics.json"), JSON.stringify(results, null, 1));
for (const w of widths) { const m = results[w]; console.log("[" + w + "]", "els", m.elements, "| h1", m.h1, "| overflowX", m.overflowX, "| glow", m.glowShadows, "| saturatedFrames", m.saturatedFrames, "| brackets", m.cornerBrackets, "| upperTracked", m.upperTracked + "/" + m.textEls, "| w>=800", m.heavyText, "| emoji", m.emoji, "| tiny<11px", m.tinyText, "| smallTap", m.smallTapTargets, "| lowContrast", m.lowContrast, "| loops", JSON.stringify(m.infiniteAnims), "| reducedMotionCss", m.hasReducedMotionCss, "| gradText", m.gradientText, "| colors", JSON.stringify(m.exactColors.slice(0, 5))); }
