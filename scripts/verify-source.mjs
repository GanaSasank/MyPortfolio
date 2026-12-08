import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');
const pkg = JSON.parse(await read('../package.json'));
const page = await read('../src/app/page.tsx');
const garage = await read('../src/components/Garage3D.tsx');
const vehiclePhoto = await read('../src/components/VehiclePhoto.tsx');
const css = await read('../src/app/globals.css');
const data = await read('../src/data/portfolio.ts');
const nextConfig = await read('../next.config.mjs');
const pagesWorkflow = await read('../.github/workflows/deploy.yml');
const layout = await read('../src/app/layout.tsx');
const vehicleAudioFiles = await Promise.all(
  ['1_sound.mp3', '2_sound.mp3', '3_sound.mp3'].map((file) => stat(new URL(`../public/audio/${file}`, import.meta.url))),
);
const metadataBlock = layout.match(/export const metadata:[\s\S]*?\n};/)?.[0] ?? '';

const checks = [
  ['Next.js 14 / React 18 dependency compatibility', pkg.dependencies.next === '14.2.31' && pkg.dependencies.react === '18.3.1' && pkg.dependencies['react-dom'] === '18.3.1' && !pkg.dependencies['@react-three/fiber'] && !pkg.dependencies.three],
  ['GitHub Pages workflow builds and deploys a static project export', /output:\s*'export'/.test(nextConfig) && /basePath:\s*process\.env\.NODE_ENV === 'production' \? '\/MyPortfolio'/.test(nextConfig) && pagesWorkflow.includes('branches: [main]') && pagesWorkflow.includes('npm ci') && pagesWorkflow.includes('path: ./out') && pagesWorkflow.includes('actions/deploy-pages@v4')],
  ['Next viewport uses its dedicated export', /export const viewport:\s*Viewport/.test(layout) && !metadataBlock.includes('viewport')],
  ['About, experience and projects have direct hash navigation', ['about', 'experience', 'projects'].every((id) => page.includes(`id: '${id}'`)) && page.includes('href={`#${item.id}`}')],
  ['Browser back/forward synchronizes the active section', page.includes("addEventListener('popstate', syncHash)")],
  ['Day/night presets and manual lighting controls are wired', page.includes("setHeadlights(mode === 'night')") && page.includes('setCabinAmbient(true)') && garage.includes('onHeadlightsChange(!headlights)') && garage.includes('onCabinAmbientChange(!cabinAmbient)')],
  ['Reduced-motion preference disables decorative vehicle animations', css.includes('@media(prefers-reduced-motion:reduce)') && css.includes('animation:none!important')],
  ['Interactive garage photo bay renders without WebGL', garage.includes('garage-3d-fallback') && garage.includes('<VehiclePhoto vehicle={selectedVehicle}') && !garage.includes('<Canvas')],
  ['Cabin lighting follows the selected car color', garage.includes('vehicle-${selectedVehicle.id}') && css.includes('.garage-3d-fallback.vehicle-about{--cabin-light:232,75,67}') && css.includes('.garage-3d-fallback.vehicle-experience{--cabin-light:245,248,255}') && css.includes('.garage-3d-fallback.vehicle-projects{--cabin-light:54,201,107}') && css.includes('.garage-3d-fallback.cabin-on .fallback-car:after{background:rgba(var(--cabin-light),.8)')],
  ['Third lineup card uses a green hover accent', data.includes("id: 'projects', number: '03'") && data.includes("accent: '#36c96b'") && css.includes('.lineup-card:hover,.lineup-card:focus-visible') && page.includes("style={{ '--accent': vehicle.accent } as CSSProperties}")],
  ['All vehicle views use the mapped car photos without the overlapping caption', vehiclePhoto.includes('about: car1') && vehiclePhoto.includes('experience: car2') && vehiclePhoto.includes('projects: car3') && page.includes('<VehiclePhoto vehicle={vehicle}') && page.includes('<VehiclePhoto vehicle={activeVehicle}') && !garage.includes('ILLUSTRATED VEHICLE BAY') && !page.includes('<div className="scene-car">')],
  ['Responsive photo and reduced-motion styles are present', css.includes('@media(max-width:700px)') && css.includes('@media(prefers-reduced-motion:reduce)') && css.includes('.lineup-card:hover .lineup-art .lineup-photo') && css.includes('.fallback-car .garage-car-photo')],
  ['Verified personal links and downloadable resume are configured', data.includes("email: 'ganasasankforit@gmail.com'") && data.includes("linkedin: 'https://www.linkedin.com/in/ganasasank/'") && data.includes("github: 'https://github.com/GanaSasank'") && data.includes("resume: '/Ganasasank_Reddy_Java_FullStack.pdf'") && page.includes('href={profile.resume}')],
  ['Resume experience, education, skills, and projects are represented', data.includes("company: 'Netradyne'") && data.includes("company: 'CGI Group'") && data.includes("company: 'VerveNest Technologies Pvt. Ltd.'") && data.includes("educationPeriod: '2019 — 2023'") && data.includes("category: 'Testing & Security'") && data.includes("name: 'RAG Knowledge Assistant'") && page.includes('skills.map(group =>')],
  ['Three vehicle-to-section mappings exist', (data.match(/id: '(about|experience|projects)'/g) ?? []).length === 3],
  ['Garage lineup cards play their matching sounds on hover and stop on leave', page.includes("about: `${assetPrefix}/audio/1_sound.mp3`") && page.includes("experience: `${assetPrefix}/audio/2_sound.mp3`") && page.includes("projects: `${assetPrefix}/audio/3_sound.mp3`") && page.includes('onMouseEnter={() => playVehicleSound(vehicle.id)}') && page.includes('onMouseLeave={stopVehicleSound}') && page.includes("if (hoverAudioRef.current === audio) setAudioNotice('')") && vehicleAudioFiles.every((file) => file.size > 0)],
];

for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} ${label}`);
  assert.ok(passed, label);
}
console.log(`\n${checks.length}/${checks.length} source checks passed. These are static checks, not browser or production-build tests.`);
