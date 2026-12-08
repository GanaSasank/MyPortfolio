# SASANK'S GARAGE — v0.3.4 prototype

A Next.js + React + TypeScript developer portfolio styled as a futuristic underground racing garage. It combines a lightweight, responsive portfolio with detailed animated SVG vehicle artwork and cinematic CSS lighting.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Verify the TypeScript project and production build with:

```bash
npm run verify:source
npm run typecheck
npm run build
```

## Portfolio structure

- **About / driver card** — profile, B.E. Information Science Engineering, New Horizon College of Engineering and CGPA 9.22/10.
- **Experience / race history** — Netradyne Technical Engineer and CGI Software Developer Apprentice.
- **Projects / build archive** — PrivacyCam, the IEEE smart door unlock publication and an AI Incident Summarizer clearly marked as a concept.
- Direct section URLs: `/#about`, `/#experience`, `/#projects`.

## Garage experience

- Three selectable vehicle representations: GT supercar, Formula-style single-seater and hypercar.
- All screen sizes use the same lightweight SVG/CSS vehicle bay; WebGL is not required.
- Day preset: cabin ambient lighting on, headlights off.
- Night preset: cabin ambient lighting on, headlights on.
- Manual cabin and headlight overrides are available. Switching presets restores that preset's defaults.
- Reduced-motion preference disables continuous scene animation and uses demand rendering.
- No audio is shipped, so the experience is silent; there is no sound toggle or audio playback to activate.

## Personalize before publishing

Edit `src/data/portfolio.ts`:

- Replace the empty `email`, `linkedin`, `github`, `instagram` and `resume` values with your real details.
- Put your resume at `public/resume.pdf` and set `resume` to `/resume.pdf`.
- Add only verified project descriptions, screenshots, repository links and metrics.
- The contact UI intentionally shows non-clickable placeholders until real values are supplied.

## Project layout

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    Garage3D.tsx
    VehicleArt.tsx
  data/
    portfolio.ts
```

## Known limitations / verification status

- Vehicle models are stylized procedural meshes, not photorealistic licensed assets or detailed imported GLB models.
- The AI Incident Summarizer is shown as a concept, not as a completed project.
- No audio, external vehicle assets, personal photos or resume PDF are included.
- Dependencies were not installed in the packaging environment. Consequently a Next.js production build and real browser/device-level interaction tests could not be run in this environment.
- The included `npm run verify:source` script checks key source invariants without installing dependencies. TypeScript/TSX syntax parsing also passes. These are not a substitute for `npm run typecheck`, `npm run build` or real browser tests after installation.
- No deployment or Git repository creation is included.


## v0.3.4 visual update

- Replaced the procedurally extruded WebGL vehicle scene with a lightweight SVG vehicle bay for consistent rendering across desktop and mobile.
- Added detailed multi-layer wheel/rim assemblies with restrained rotation, headlamp bloom, floor underglow, garage lighting and subtle idle movement.
- Preserved day/night presets, manual cabin/headlight controls, section navigation and reduced-motion support.
- The vehicle artwork is stylized vector illustration, not a photorealistic 3D asset.


## v0.3.4 wheel and lighting update

- Rebuilt the SVG wheel assemblies with tyre shoulder/tread details, drilled brake discs, paired metallic spokes and a visible brake caliper.
- Removed continuous wheel spinning while parked. Wheels rotate on lineup-card hover or keyboard focus only.
- Increased the night-mode headlamp bloom.
- The vehicle illustrations remain stylized SVG artwork, not photorealistic images.
