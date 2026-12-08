import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const pkg = JSON.parse(await read('../package.json'));
const page = await read('../src/app/page.tsx');
const garage = await read('../src/components/Garage3D.tsx');
const css = await read('../src/app/globals.css');
const data = await read('../src/data/portfolio.ts');
const layout = await read('../src/app/layout.tsx');
const metadataBlock = layout.match(/export const metadata:[\s\S]*?\n};/)?.[0] ?? '';

const checks = [
  ['Next.js 14 / React 18 dependency compatibility', pkg.dependencies.next === '14.2.31' && pkg.dependencies.react === '18.3.1' && pkg.dependencies['react-dom'] === '18.3.1' && !pkg.dependencies['@react-three/fiber'] && !pkg.dependencies.three],
  ['Next viewport uses its dedicated export', /export const viewport:\s*Viewport/.test(layout) && !metadataBlock.includes('viewport')],
  ['About, experience and projects have direct hash navigation', ['about', 'experience', 'projects'].every((id) => page.includes(`id: '${id}'`)) && page.includes('href={`#${item.id}`}')],
  ['Browser back/forward synchronizes the active section', page.includes("addEventListener('popstate', syncHash)")],
  ['Day/night presets and manual lighting controls are wired', page.includes("setHeadlights(mode === 'night')") && page.includes('setCabinAmbient(true)') && garage.includes('onHeadlightsChange(!headlights)') && garage.includes('onCabinAmbientChange(!cabinAmbient)')],
  ['Reduced-motion preference disables decorative vehicle animations', css.includes('@media(prefers-reduced-motion:reduce)') && css.includes('.vehicle-art .wheel-assembly') && css.includes('animation:none!important')],
  ['Lightweight SVG garage renders without requiring WebGL', garage.includes('garage-3d-fallback') && garage.includes('<VehicleArt vehicle={selectedVehicle} selected />') && !garage.includes('<Canvas')],
  ['Responsive, reduced-motion and wheel-light animations are present', css.includes('@media(max-width:700px)') && css.includes('@media(prefers-reduced-motion:reduce)') && css.includes('@keyframes wheel-spin') && css.includes('@keyframes headlamp-pulse')],
  ['Missing personal links remain non-clickable placeholders', data.includes("email: ''") && data.includes("linkedin: ''") && data.includes("github: ''") && page.includes('ADD EMAIL IN src/data/portfolio.ts')],
  ['Three vehicle-to-section mappings exist', (data.match(/id: '(about|experience|projects)'/g) ?? []).length === 3],
  ['Detailed wheel assemblies replace plain wheel circles', (await read('../src/components/VehicleArt.tsx')).includes('wheel-assembly') && (await read('../src/components/VehicleArt.tsx')).includes('wheel-rotor') && (await read('../src/components/VehicleArt.tsx')).includes('Ventilated brake disc')],
  ['No audio playback is bundled', !garage.includes('AudioListener') && !garage.includes('new Audio(')],
];

for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`);
  assert.ok(passed, label);
}
console.log(`\n${checks.length}/${checks.length} source checks passed. These are static checks, not browser or production-build tests.`);
