---
name: unslop-page-audit
description: >-
  Use when asked to audit, "unslop", clean up or sanity-check a screen, page or
  live URL, or before shipping a redesign. Checks for AI-looking and
  over-decorated UI against the project's own house style (fill in the "Your
  house style" section), runs core UX usability checks, scores each page 0-100,
  proposes a direction and stops for approval before any edit. Read-only by
  default.
---
# Unslop page audit

Adapted from **unslop** by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). This is an adaptation, not the original. Changes: reworded and extended slop signs, a fill-in "house style" exceptions list with tip-over rules, a 0-100 score, a screenshot-and-metrics helper (`snapshot.mjs`), and core UX usability checks. Ideas on scoring and on not re-flagging decisions that were already made also came from marcosnovo/unslop-design (MIT). Keep this credit in any copy or adaptation. See NOTICE.

Slop is not "uses neon" or "uses gradients". Slop is decoration spread over the interface with no decision behind it. Many brands are deliberately loud in a few places and quiet everywhere else; the audit tells the two apart. Often what an audit finds is a good brand choice used too many times.

**Read-only by default.** Audit, score, propose, then stop. Edit code only after the project owner approves a direction, and only through the project's normal change process (for example a pull request they review). Never push to the main branch and never change a live site without that approval.

Helper files in this skill's folder: `slop-signs.md` (numbered signs and severities), `snapshot.mjs` (screenshots at 390 and 1280 plus measurements), `package.json`. Read `slop-signs.md` before auditing, and fill in "Your house style" (section 3) if the project has a brand.

## 1. Look at the screen

1. Judge what people see, not only code.
   - Live URL or local HTML: `node snapshot.mjs <url|file> <outDir> --name <page> [--widths 390,1280] [--click '<selector>'] [--reduced-motion] [--dark|--light]`
   - Setup once: `npm i playwright-core` (it drives your installed Chrome; set `CHROME_PATH` if it is not at a standard path). Output: top and full-page PNGs per width, and `<name>.metrics.json`. By default the page renders with the browser's normal colour scheme; add `--dark` if the product is designed for dark mode.
   - First-visit gates (region picker, cookie banner) can hide the real page. Capture once as-is, then again with `--click` to dismiss, and audit both. Check each page; a gate may appear on only one. The click happens in a throwaway browser only.
   - Run once more with `--reduced-motion` on any page that has motion.
2. Open the PNGs and look. Metrics are hints, never findings by themselves (see the cheat sheet at the end).
3. If you have the code, find the files that render the screen and cite file:line.
4. Screenshot only? Say the audit is visual only. Logged-out and signed-in views can differ: say which states you did not see.

## 2. Audit

Walk `slop-signs.md` group by group. For each sign found log: ID, where (selector, file:line or screen region), width (390, 1280 or both), evidence with numbers or a screenshot name, severity, and "house tip-over" if it is a house choice used too much (section 3). Count each sign once per page however often it repeats. Tag findings in the shared header and footer "chrome": they repeat on every page, so log them on each page but rank the fix by pages recovered. List what is good too; a fair audit credits craft.

## 3. Your house style: exceptions (never flag by themselves) and where they tip over

Skip this section if the project has no defined brand; then judge every sign on its own merits.

Fill this in from the project's brand guide or its most polished page before auditing. The values below are **examples only**; replace them with the project's own.

```
Background:        EXAMPLE #FFFFFF
Surfaces:          EXAMPLE #F6F7F9, #EEF0F3
Text:              EXAMPLE #111827 (primary), #6B7280 (muted)
Accent / CTA:      EXAMPLE #2563EB, with text EXAMPLE #FFFFFF on it
Secondary colour:  EXAMPLE #F59E0B, used only for warnings
Display font:      EXAMPLE Fraunces
Body font:         EXAMPLE Inter
Corner radius:     EXAMPLE 8px
Frames/borders:    EXAMPLE 1px hairline
Signature effect:  EXAMPLE none
```

| Intentional | Tips into slop when |
|---|---|
| One accent colour (example #2563EB) | Another accent fills buttons, links or a whole footer (e.g. #3B82F6 beside #2563EB). A secondary colour used as a second brand colour instead of its set role (status, warnings). More than 2 accent hues competing. |
| Display font for headings (example Fraunces) | Used small (roughly under 20px), in body or labels; or a heading set in tracked all-caps sans at weight 800 instead. |
| Surface ramp | Muted text under 4.5:1; stray background shades mixed into the ramp for no reason. |
| Thin frames and the house radius | Frames inside frames; more than about 6 accent frames in one viewport; a frame on every tab, chip and footer link. |
| A signature ornament (corner brackets, tiles, badges) | On every card, tab and tile. Keep it for one featured element per screen. |
| Glow | On idle repeated elements. OK: primary CTA hover/focus, one featured element. |
| Uppercase tracked small labels and button text | Headings, nav and body in caps; over about 30% of text elements uppercase-tracked; weight 800. |
| Mono for data and meta | Mono for most of the screen. |
| A decorative signature effect in one hero region (aria-hidden, low contrast) | Behind readable text, high contrast, or page-wide on every page. |
| Semantic red or amber for errors and unavailable states | Used decoratively. |

Log a tip-over as the sign it matches (C5, K3, K4, T2...) and mark it "house tip-over" so the owner sees a brand choice used too much, not a brand mistake. Different pages of one product should share the same radius, accent and focus ring; log drift.

## 4. Decide scope

- **Heavy** (score under 70, or clusters of gradients, emoji, hype): full process.
- **Light** (70 to 89): polish mode. Fix only what the audit found, keep palette, type, layout. Bigger ideas go in as suggestions.
- **None** (90+): say so plainly; give at most 2 or 3 refinements with exact values. Do not redesign a good screen.
- **Branded projects:** if the brand is fixed, even a heavy score means "tip-over cleanup" (cut frames, glow, caps, the second accent), never a new direction, unless the owner asks for one. If the band and what you see disagree, say so and explain.

## 5. Direction (stop and ask)

Write five lines: Product (one plain sentence), Character (two or three concrete words, never clean, modern, sleek or premium), World, Moments (the one or two places the richness lives), Signature (one small repeated detail). For branded work, confirm the brand and name each page's one bright moment. Show the audit, score and direction, then wait for the owner to approve. Skip the wait only if the owner already said to go ahead.

## 6. Passes (whole screen per pass, in order)

Use the values from "Your house style" where a pass refers to them.

1. Spacing: 4px grid (2px nudges ok), same thing same size, smaller gaps inside groups than between, 44px tap targets.
2. Color: one accent, three text roles, 4.5:1 text, readable text on the accent fill, hairline borders, glow only where section 3 allows.
3. Icons: one icon set, one size and stroke, text-role colour, no emoji.
4. Copy: say what it does for whom, no hype, no greetings, no exclamation marks, no unverified claims, short labels.
5. Type: display face at 20px and up; body 400/500; small labels 600-700; nothing under 11px; tabular numbers.
6. Layout: one primary action, one bright moment per screen, hierarchy between siblings, paged rows rather than autoplay unless the product intends otherwise.
7. Details: nested radius, frame budget (section 3), ornaments on the featured item only, hover and focus states, quiet counts.
8. Visuals: show the real product; decorative filler only in one hero region.
9. Motion: loops only for live status, transitions on named properties at about 160ms, reduced motion honoured.

## 7. Score (0 to 100, per page)

Start at 100 and subtract per sign found on that page: H 5, M 2, L 1. Each sign once per page. At most 20 lost per group. Floor 0. Bands: 90+ no slop, 70 to 89 light, under 70 heavy. Use signs from both widths for a page. Report each page, then the site mean and the lowest. Re-score after fixes on the same pages and widths so before and after compare.

## 8. Output

1. Scope line: pages, widths, states seen, score table (page, score, band, points lost per group).
2. Findings table: ID | sign | where and evidence | width | pages | severity | house tip-over?
3. Checked and clean (one line), and what is good (3 bullets max).
4. Top 5 fixes in plain words, ordered by points recovered across pages, shared-chrome fixes first when they win.
5. Direction block (section 5) and the question for the owner.
6. For any redesign: 2 or 3 visually distinct options, different in component design (card shape, frame, image treatment, type, buttons), not one component rearranged, each with a mockup.

## 9. Accessibility and reduced motion

Check, never assume: visible focus on every control and a consistent ring (A2, A6); text contrast 4.5:1, 3:1 large (C8, C9); tap targets 44px (S5); one h1 and ordered headings (A1); alt text and button names (A3); meaning not carried by colour alone (A4); run `snapshot.mjs` with `--reduced-motion` and confirm infinite animations drop to none (M5); canvas, WebGPU or shader effects have a static fallback for browsers without WebGPU (A5).

## 10. Core UX usability checks

Flag any of these baseline usability gaps when auditing forms, flows, lists, or content pages:

1. **Primary CTA in one spot:** Keep the main action button in a consistent position across multi-step modals or flows (e.g., sticky/aligned footer) so the user's cursor never chases it.
2. **Labels above inputs:** Always render visible `<label>` elements above form fields; never rely on placeholders that disappear once typing starts.
3. **Errors explain the fix:** Pair validation errors with `aria-describedby` and state how to fix the input with an example (e.g., `"Enter a valid email, like name@example.com"`), not generic `"Invalid input"`.
4. **Preserve scroll position:** Navigating back from a detail page to a list or catalog should restore the user's prior scroll position instead of jumping to the top.
5. **Show progress in multi-step flows:** Include a clear step counter (`Step 2 of 3`) and progress bar in any multi-step checkout, onboarding, or wizard flow.
6. **Obvious selected states:** Active options (plans, tiers, filters) must combine at least two clear signals, such as accent border, surface tint, and checkmark/indicator, never a faint background shade shift alone.
7. **Separate destructive actions:** Keep Delete/Remove physically separated from Save/Submit (and consider hold-to-confirm or a confirmation step) to prevent accidental clicks.
8. **Empty states teach:** Zero-result searches and empty views should echo the query/context, suggest how to recover, and provide clear next-step links or actions (`Clear search`, popular items).
9. **Explain disabled buttons:** When a primary button is disabled, link a brief helper line via `aria-describedby` explaining what is required to enable it (e.g., `"Accept the terms to continue"`).
10. **Readable line length:** Constrain body prose columns to `max-width: 65ch` (about 45-75 characters per line) so readers do not lose their place on wide screens.

## Metrics cheat sheet (snapshot.mjs output)

| Metric | Points at | Trust it when |
|---|---|---|
| exactColors, hueBuckets | C5 second accent | the hex values are near-twins; confirm in the shot where each is used |
| lowContrast, lowContrastSamples | C8, C9 | text sits on a flat fill; gradient-clipped text is skipped |
| glowShadows, cornerBrackets, saturatedFrames | C3, K3, K4 | you also see it in the screenshot; counts are page-wide, not per viewport |
| upperTracked / textEls, heavyText | T2, T1 | ratio over ~30%, or 800 on small labels |
| tinyText, tinySamples, minFontPx | T4 | text is not inside aria-hidden decor (already skipped) |
| oddSpacing / spacingValues | S1 | confirm in code; fluid clamp() values can read as odd |
| smallTapTargets, tapSamples | S5 | the link is not covered by a larger whole-card link |
| infiniteAnims, hasReducedMotionCss | M1, M5 | compare a normal run with a --reduced-motion run |
| h1, imgsNoAlt, buttonsNoName | A1, A3 | always |
| overflowX | S6 | always |
