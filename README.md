# Public skill by dev dad

An agent skill, cleaned up for sharing. It is an adaptation of other people's work; see Credits and its NOTICE file.

## unslop-page-audit

Audits a screen, page or live URL for UI that looks generic or over-decorated ("AI slop"), judged against the project's own house style. It takes screenshots at phone (390 px) and desktop (1280 px) widths, measures style details such as colours, contrast, glows, font sizes and tap targets, checks accessibility and core UX basics, and scores each page from 0 to 100. It then proposes a direction and **stops for the owner's approval before any edit**. It is read-only by default.

Files: `SKILL.md` (the instructions), `slop-signs.md` (the numbered list of signs), `snapshot.mjs` (screenshots and measurements), `package.json`, `LICENSE`, `NOTICE`.

### Requirements
- Node.js (tested on Node 24)
- `playwright-core` (`npm i playwright-core` in the skill folder)
- An installed Google Chrome or Chromium. Set `CHROME_PATH` if it is not in a standard location.

### Use
1. Copy the `unslop-page-audit` folder into the skills folder your agent reads.
2. If the project has a brand, fill in the "Your house style" section of `SKILL.md` with its colours, fonts and radii. The values there now are labelled examples.
3. Ask the agent to audit a page or URL. To take screenshots yourself:
   ```
   cd unslop-page-audit
   npm i playwright-core
   node snapshot.mjs https://example.com ./audit-output --name home
   ```
   Options: `--widths 390,1280`, `--click '<selector>'` to dismiss a cookie banner or gate in a throwaway browser, `--reduced-motion`, `--dark` or `--light` to emulate a colour scheme.

### Limits
- Metrics are hints. The agent still has to look at the screenshots and confirm each finding.
- Screenshot-only audits cannot see code, and logged-out views may differ from signed-in ones.
- Scores are a guide for prioritising fixes, not a quality certification.

## Credits
- **unslop** by Damir Sokolovsky (@heydamir), https://github.com/heydamir/unslop, CC BY 4.0. `unslop-page-audit` is adapted from it; the changes are listed in its NOTICE.
- **unslop-design** by Marcos Novo, https://github.com/marcosnovo/unslop-design, MIT. Source of ideas on scoring and on not re-flagging decisions already made.
- The core UX usability checks are based on a "10 UX/UI usability rules" Instagram reel, https://www.instagram.com/reel/DgWIRkYtR2T/.

## Licence
- `unslop-page-audit`: CC BY 4.0 (see its LICENSE and NOTICE).
