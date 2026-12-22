# Slop signs (reference for unslop-page-audit)

Credit: the idea of a numbered, evidence-based slop list comes from unslop by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, CC BY 4.0. The signs here are reworded and extended. Ideas on scoring and on context so decided things aren't re-flagged came from marcosnovo/unslop-design (MIT). This is an adaptation, not the original.

How to use: walk every group. Log a sign only with evidence (selector, file:line, or a screenshot region, plus the width). Count each sign once per page, however many instances. Severity: H = 5 points, M = 2, L = 1. "House" notes say where a project's own brand choices stop and slop starts; read "Your house style" in SKILL.md first and fill it in with the project's values. Any colour or font named in a House note is an example.

## C. Color and surfaces
- C1 H | Purple-to-blue, violet-to-pink or any hue-to-hue gradient on backgrounds, buttons or the active nav item.
- C2 H | Gradient or shimmer text on headings, numbers or the logo.
- C3 M | Glow shadows on idle, repeated things (every card, chip, pill). House: a glow is allowed on the primary CTA hover/focus and at most one featured element.
- C4 M | Radial colour washes or blurred blobs behind readable content.
- C5 M | A second accent that competes with the first, especially a near-twin (two blues, two golds). House: one accent. A secondary colour keeps its set role (time, status, warnings); red/amber only for real error or unavailable states.
- C6 M | Everything highlighted, so no single "bright thing" per screen.
- C7 M | Many near-identical tints for text instead of three roles (primary, secondary, muted).
- C8 H | Text on an accent fill below 4.5:1 (e.g. white on a light accent). House: the brand's chosen text colour on its accent, at 4.5:1 or better.
- C9 M | Body or muted text below 4.5:1 on its surface (small muted grey on a tinted surface is the usual culprit).
- C10 L | Glass cards with a white inner highlight and coloured shadow.
- C11 L | Several different background shades on one screen (e.g. pure #000 or #FFF next to the tinted ramp) without a reason.
- C12 M | Accent-coloured frames on non-featured elements, many at once. See K3.

## T. Type
- T1 M | Weight 800/900 on headings, labels or body. House: 400/500 body, 600-700 small labels, the display face for headings.
- T2 M | Uppercase with tracking on headings, nav, tabs, buttons and meta all at once. House: only small labels and button text. Over ~30% of text elements uppercase-tracked on one screen = flag.
- T3 M | More than ~8 distinct font sizes or more than 4 weights on one screen.
- T4 M | Text under 11px (8, 9, 10px meta, pills, tabs). One 10px label is L; a pattern is M.
- T5 L | Mixed number formats, no tabular-nums on stats and prices.
- T6 L | Negative letter-spacing on small text.
- T7 L | Italic used for emphasis.
- T8 M | Display face below ~20px or in body copy, or a wide-tracked display face anywhere.
- T9 L | More than two families plus one mono, or a fallback font showing where a brand font should.
- T10 L | Mono used for most of the interface instead of data and meta only.

## I. Icons
- I1 M | Emoji as icons, bullets, labels or status.
- I2 L | Mixed icon sets, sizes or stroke widths.
- I3 L | Icons with their own colours instead of the text role colour.
- I4 L | An icon on every title, card or section label.
- I5 L | Sparkle for anything "AI".

## S. Spacing and sizing
- S1 M | Off-grid values (13, 9, 5, 7, 11px padding or gap). Half-steps of 2px are fine for nudges.
- S2 M | Sibling items with different padding, heights or gaps.
- S3 M | Groups closer to their neighbours than to their own items.
- S4 L | Uneven vertical rhythm: big gap above a section, cramped below.
- S5 M | Touch targets under 44px tall or wide (links in cards, toggles, chips).
- S6 M | Horizontal overflow, clipped or badly wrapped text at 390.

## P. Copy
- P1 M | Greeting headlines ("Welcome back!").
- P2 M | Exclamation marks in UI text.
- P3 M | Hype words (supercharge, seamless, unlock, magic, revolutionary, AI-powered).
- P4 M | Unverifiable claims (Loved by 10,000+, 10x faster). Ask the owner before keeping any.
- P5 L | Fake-looking data ([X], 123,456, lorem).
- P6 L | Trailing periods on labels, buttons and headings.
- P7 L | Wordy placeholders ("Search anything...").
- P8 L | Decorative badges (New, Beta, PRO) with no job.
- P9 L | A change figure with no baseline (+12% vs what?).
- P10 M | A headline or tagline that fits any product, or copy that just restates the UI.

## K. Components
- K1 M | Glowing pills for counts, plans, shortcuts or status.
- K2 M | Everything a full pill, regardless of size, when the house radius is small (pills only for real toggles/chips). Also log radius drift between pages of one product (pill CTAs on one page, small radii on the next) as L.
- K3 M | Too many competing frames in one view: box inside box inside box, or more than ~6 accent frames visible per viewport.
- K4 M | Corner brackets or ornaments on every repeated element (cards, tabs, footer links). House: only on a featured tile or hero.
- K5 M | A row of identical boxed items (8 equal tab boxes) with no obvious hierarchy or active state.
- K6 L | Rainbow, glowing or pill-shaped chart bars; several accents in one series.
- K7 L | Sparklines or mini bars stuffed into stat cards.
- K8 L | Logo as a gradient tile with a sparkle or a glossy orb.
- K9 M | No clear primary action, or more than one primary button per view. House: one filled accent button.
- K10 L | A framed icon tile around every footer or utility link.

## L. Layout
- L1 M | Everything stacked and centred with no real visual (the template hero). OK for a short hero if it has one clear job.
- L2 M | Three or more buttons or chips competing in the hero.
- L3 L | Equal-size cards everywhere with no hierarchy.
- L4 M | The first screen has no clear job, or a gate or modal blocks it with no way to skip.
- L5 L | Auto-advancing carousels or endless scroll where paged cards were intended.
- L6 L | Two navs that repeat each other (header links plus a sub-nav plus a footer grid of the same links).
- L7 L | A dead empty band or a hero that does not fill the viewport.

## V. Visuals
- V1 M | Glossy blobs, orbs, nebulas, floating cubes, holographic brains or robots.
- V2 M | A hero visual unrelated to the product.
- V3 L | Decorative filler (text rain, grids, particles) behind readable content, or without aria-hidden. House: a signature decorative effect may live in one hero region at low contrast.
- V4 L | Text or fake buttons baked into an image.
- V5 L | Images with hard edges and a background shade that differs from the page.
- V6 L | A visual on every section.

## M. Motion
- M1 M | Infinite loops (pulse, glow, float, shimmer) on things that are not live.
- M2 M | transition: all, hover:scale on cards, bouncy springs.
- M3 L | Everything flying in on load from different directions; parallax.
- M4 L | Animating width, height, top or left instead of transform and opacity.
- M5 H | No prefers-reduced-motion handling for loops, canvas or shader effects (test it, don't assume).

## A. Robustness and accessibility

Shared chrome (header, footer, account button) repeats on every page. Log a chrome finding on each page it appears, tag it "shared chrome", and when ranking fixes count the pages one fix recovers.
- A1 M | No <h1>, or skipped heading levels.
- A2 H | No visible keyboard focus state on interactive elements.
- A3 M | Icon-only buttons with no accessible name; images without alt.
- A4 M | Meaning carried by colour alone (e.g. green vs red with no text or icon).
- A5 M | Canvas, WebGPU or shader effects with no static fallback for browsers without WebGPU.
- A6 L | Focus rings that differ from control to control (browser default on some, custom accent ring on others), or no skip-to-content link.
