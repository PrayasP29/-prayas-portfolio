# PRAYAS. — Developer portfolio (revision 6.0)

## Present immediately
Double-click `presentation.html` in Chrome or Edge. No installation, internet, or server is required for the website. External project, email, and social links require their usual services. Move the cursor across the character to reveal the corresponding part of the original blazer portrait; the compact face brush is retained. Move away to let the glowing trail fade. The button toggles the complete portrait. Scroll to move between sections and rotate the case-file project archive. Use the arrow buttons, clickable spines, keyboard arrows (focused archive), or horizontal drag to switch projects; View Case opens the expanded project sheet.

## Run locally (Windows PowerShell)
Requires Node.js 18+; no npm install is necessary.

```powershell
npm run dev
```

Open `http://127.0.0.1:5173` in your browser. Keep the terminal open. If the port is occupied, stop the old server with Ctrl+C or run:

```powershell
$env:PORT = '5174'
npm run dev
```

Then visit `http://127.0.0.1:5174`. This revision fixes the root-directory validation issue that caused a 403 on `/`. `npm run build` copies the static distribution to `dist/`; `npm run preview` serves it. `npm run presentation` regenerates the standalone HTML.

## Project structure
- `src/main.mjs`: React sections, persistent character and scroll-driven project deck.
- `src/reveal.mjs`: WebGL shader and Canvas fallback, full-portrait organic reveal.
- `src/projects.mjs`: two featured projects from the supplied resume (Lynkly and Travel Agentic System).
- `src/style.css`: responsive layout, typography, transitions and reduced-motion rules.
- `public/assets/`: supplied portrait cutouts and contour artwork.
- `vendor/runtime.mjs`: bundled React/ReactDOM runtime from prior source; offline-ready native ES modules, not a Vite build.
- `scripts/`: local server, static build and standalone packager.

## Revision notes
- Revision 7: replaced both About introduction paragraphs with the supplied wording; reused the chapter label Courier New typeface in sentence case, with responsive sizing and spacing. Mobile About section height increased to keep the longer text separate from both portraits. Tested the About layout in Chromium at 1440×900, 1366×768, 1024×640, 768×1024, 390×844, 320×568 and 1920×1080; no JavaScript errors or horizontal overflow observed.
- Revision 6: same-size editorial hero quotation, lower compact hero card, matched portrait heights and footer clearance, larger serif skill labels and descriptions, high-contrast certification panel. Scroll performance improvements: cached layout measurements, transform-only character scaling, idle animation loop suspension, no repeated offscreen Canvas resize, static image outside hero, less backdrop blur and precomputed Canvas edge noise. Desktop 1440×900 and 1366×768, mobile 390×844 and 320×568 were exercised with no JavaScript errors or horizontal overflow; project navigation and detail dialog tested. Real-world FPS on Windows and native GPU WebGL remain unverified.
- Revision 5: matching hero and Toolkit base gradient, refined archive spacing and slightly smaller case covers, a smaller work-section character below its instruction, and the About portrait shifted right.
- Revision 5 browser tests: desktop 1440×900, 1366×768, 1024×640 and mobile 390×844 showed clear archive headings and controls, no horizontal overflow, no page errors, and working project navigation and detail dialog. Face, torso and complete portrait reveal were exercised in Canvas mode. Standalone content was loaded in Chromium via set_content because file URLs are blocked in this environment.
- Upright character poses at every section anchor, with gentle tilt only in transit.
- Larger, higher-contrast navigation and labels, editorial serif About prose rewritten from the resume, and a LeetCode contact link.
- Two real CSS 3D case-file covers and spines, scroll-scrubbed rotation, horizontal drag, arrows, keyboard navigation, and a clip-animated detail sheet. The two featured projects are unchanged; no fictional archive entries.
- Browser tests confirmed both archive selections, the expanded detail sheet, Escape close, and upright poses on desktop and mobile; the Canvas fallback was used. The 320px layout was inspected in the preceding test run. Native Windows and GPU WebGL rendering remain unverified.
- Name-led wordmark: PRAYAS. Replaced the former UNMASKED branding, maintaining the burgundy/ivory palette.
- Full-portrait reveal: the compact brush follows the cursor across the entire character, and the button reveals the full supplied blazer portrait. Original portraits differ, so alignment remains approximate.
- Smaller alter ego with more separation from the blazer image. The fixed character travels in front of chapter dividers rather than being sliced by them; the fixed navigation remains on top.
- Education, CGPA, technical skills, AWS Academy certification and featured projects are grounded in the supplied resume. Email and the resume's LinkedIn redirect are used for contact; phone number and resume PDF are not published.
- Project art uses illustrative architecture diagrams, not real screenshots. External demo and LinkedIn redirect availability were not tested.
- The character is a PNG cutout, not a rigged 3D model. Position, scale and tilt are animated; full 3D rotation is not possible with this asset.
- Chromium desktop/mobile tests exercised standalone content, face reveal, section transition and second project selection. Canvas fallback was selected; GPU WebGL operation remains unverified. Local server HTTP checks returned 200 for homepage and module, 403 for traversal. Windows execution was not tested directly.
