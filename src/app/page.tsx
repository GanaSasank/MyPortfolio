'use client';

import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import dynamic from 'next/dynamic';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Linkedin, Mail, Moon, Sun, Gauge, Cpu, Crosshair, Menu, X } from 'lucide-react';
import VehiclePhoto from '@/components/VehiclePhoto';
import { experience, profile, projects, skills, vehicles, type GarageSection } from '@/data/portfolio';

const Garage3D = dynamic(() => import('@/components/Garage3D'), { ssr: false, loading: () => <div className="garage-3d-loading">INITIALIZING VEHICLE BAY…</div> });

const assetPrefix = process.env.NODE_ENV === 'production' ? '/MyPortfolio' : '';
const vehicleSounds: Record<GarageSection, string> = {
  about: `${assetPrefix}/audio/1_sound.mp3`,
  experience: `${assetPrefix}/audio/2_sound.mp3`,
  projects: `${assetPrefix}/audio/3_sound.mp3`,
};

const navItems: { id: GarageSection; label: string; code: string }[] = [
  { id: 'about', label: 'Driver profile', code: '01' },
  { id: 'experience', label: 'Race history', code: '02' },
  { id: 'projects', label: 'Build archive', code: '03' },
];

export default function GaragePage() {
  const [mode, setMode] = useState<'day' | 'night'>('night');
  const [active, setActive] = useState<GarageSection>('about');
  const [preview, setPreview] = useState<GarageSection>('about');
  const [showSection, setShowSection] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cabinAmbient, setCabinAmbient] = useState(true);
  const [headlights, setHeadlights] = useState(true);
  const [audioNotice, setAudioNotice] = useState('');
  const hoverAudioRef = useRef<HTMLAudioElement | null>(null);
  const activeVehicle = useMemo(() => vehicles.find(v => v.id === active) ?? vehicles[0], [active]);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '') as GarageSection;
      if (navItems.some(item => item.id === hash)) { setActive(hash); setPreview(hash); setShowSection(true); }
      else setShowSection(false);
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  useEffect(() => {
    // Switching presets restores the documented baseline before manual overrides.
    setCabinAmbient(true);
    setHeadlights(mode === 'night');
  }, [mode]);

  useEffect(() => () => {
    hoverAudioRef.current?.pause();
    hoverAudioRef.current = null;
  }, []);

  function stopVehicleSound() {
    const audio = hoverAudioRef.current;
    if (!audio) return;
    hoverAudioRef.current = null;
    audio.pause();
    audio.currentTime = 0;
  }
  function playVehicleSound(vehicleId: GarageSection) {
    stopVehicleSound();
    const audio = new Audio(vehicleSounds[vehicleId]);
    hoverAudioRef.current = audio;
    void audio.play().then(() => {
      if (hoverAudioRef.current === audio) setAudioNotice('');
    }).catch((error: unknown) => {
      if (hoverAudioRef.current !== audio) return;
      if (error instanceof DOMException && error.name === 'AbortError') return;
      if (error instanceof DOMException && error.name === 'NotAllowedError') {
        setAudioNotice('Audio was blocked. Click or tap the page, then hover over a car again.');
        return;
      }
      console.error('Unable to play vehicle hover audio.', error);
      setAudioNotice('Vehicle audio could not be played.');
    });
  }

  function openSection(section: GarageSection) {
    setActive(section);
    setPreview(section);
    setShowSection(true);
    setMenuOpen(false);
    window.history.pushState(null, '', `#${section}`);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function returnToGarage() {
    setShowSection(false);
    setMenuOpen(false);
    window.history.pushState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  return <main className={`garage-v2 ${mode}`} id="main-content" tabIndex={-1}>
    <a className="skip-link" href="#main-content">SKIP TO PORTFOLIO CONTENT</a>
    <div className="grain" aria-hidden="true" />
    <header className="masthead">
      <a className="wordmark" href="#top" onClick={returnToGarage} aria-label="Sasank's Garage home">
        <span className="wordmark-icon">S<span>G</span></span>
        <span className="wordmark-type">SASANK<span>'S GARAGE</span><small>ENGINEERING / PERFORMANCE / IDEAS</small></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        {navItems.map(item => <a key={item.id} href={`#${item.id}`} className={showSection && active === item.id ? 'active' : ''} onClick={e => { e.preventDefault(); openSection(item.id); }}>{item.label}</a>)}
      </nav>
      <div className="masthead-actions">
        <span className="facility-status"><i/> FACILITY ONLINE</span>
        <button className="lighting-toggle" onClick={() => setMode(mode === 'night' ? 'day' : 'night')} aria-label={`Switch to ${mode === 'night' ? 'day' : 'night'} lighting`} aria-pressed={mode === 'night'}>
          {mode === 'night' ? <Moon size={15}/> : <Sun size={15}/>}<span>{mode === 'night' ? 'NIGHT' : 'DAY'} MODE</span>
        </button>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>
    {menuOpen && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{navItems.map(item => <button key={item.id} onClick={() => openSection(item.id)}>{item.code} / {item.label}<ArrowUpRight size={16}/></button>)}</nav>}

    {!showSection ? <>
      <section className="hero-v2" id="top">
        <div className="hero-rail"><span>01 / 03</span><i/><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></div>
        <div className="hero-copy-v2">
          <div className="overline"><span className="overline-dash"/> PERSONAL ENGINEERING GARAGE <span className="overline-code">IND / 2026</span></div>
          <p className="hero-pretitle">WELCOME TO THE GRID.</p>
          <h1>BUILT TO<br/><em>GO BEYOND.</em></h1>
          <p className="hero-manifesto">Software Engineer with 2+ years of experience building scalable Java, Spring Boot, and cloud-native backend systems.</p>
          <div className="hero-specialties"><span><Cpu size={14}/> JAVA</span><b>×</b><span><Crosshair size={14}/> BACKEND</span><b>×</b><span><Gauge size={14}/> CLOUD</span></div>
          <div className="hero-cta-row"><button className="cta-primary" onClick={() => { setPreview('projects'); openSection('projects'); }}>EXPLORE BUILDS <ArrowUpRight size={17}/></button><button className="cta-secondary" onClick={() => { setPreview('about'); openSection('about'); }}>MEET THE DRIVER <span>↗</span></button></div>
          <div className="hero-footnote"><span>INDEPENDENT MIND. ENGINEERING DRIVE.</span><span>SCROLL / SELECT / DISCOVER</span></div>
        </div>
        <div className="garage-scene" role="region" aria-label="Interactive futuristic underground garage">
          <div className="scene-topline"><span>GARAGE 001</span><span>PRIVATE MOTORSPORT FACILITY</span><span>LEVEL -02</span></div>
          <div className="scene-ceiling"><i/><i/><i/><i/></div>
          <div className="scene-backwall"><div className="backwall-mark">SG<span> / 01</span></div><div className="backwall-sub">ENGINEERING BEYOND LIMITS</div><div className="backwall-lines"/></div>
          <div className="scene-columns"><i/><i/><i/></div>
          <div className="scene-light-beam"/>
          <div className="scene-car-glow"/>
          <Garage3D selected={preview} mode={mode} cabinAmbient={cabinAmbient} headlights={headlights} onCabinAmbientChange={setCabinAmbient} onHeadlightsChange={setHeadlights} onSelect={setPreview}/>
          <div className="scene-headlight left"/><div className="scene-headlight right"/>
          <div className="scene-floor"><i/><i/><i/><i/><i/><i/></div>
          <div className="scene-telemetry"><span>01 / GT PLATFORM</span><b>READY TO DRIVE</b><span>POWERED BY CURIOSITY</span></div>
          <div className="scene-coordinate">IND / PERSONAL GARAGE</div>
        </div>
        <div className="hero-index"><b>SG.</b><span>THE NEXT LAP STARTS HERE</span></div>
      </section>

      <section className="collection-v2" id="collection">
        <div className="collection-heading"><div><span className="micro-label">SELECT YOUR ENTRY POINT / 001—003</span><h2>THE <em>GARAGE LINEUP</em></h2></div><p>Three machines. Three chapters.<br/>Choose where you want to go.</p></div>
        <div className="lineup-grid">{vehicles.map((vehicle, index) => <button key={vehicle.id} className={`lineup-card lineup-${vehicle.model}`} onMouseEnter={() => playVehicleSound(vehicle.id)} onMouseLeave={stopVehicleSound} onClick={() => { stopVehicleSound(); setPreview(vehicle.id); openSection(vehicle.id); }} style={{ '--accent': vehicle.accent } as CSSProperties}>
          <div className="lineup-top"><span>{vehicle.number} / {vehicle.type}</span><ArrowUpRight size={17}/></div>
          <div className="lineup-art"><div className="lineup-orbit"/><div className="lineup-glow"/><VehiclePhoto vehicle={vehicle} className="vehicle-photo lineup-photo"/><span className="lineup-watermark">{index === 0 ? 'GT' : index === 1 ? 'F1' : 'HX'}</span></div>
          <div className="lineup-bottom"><div><span className="micro-label">{vehicle.eyebrow}</span><h3>{vehicle.name}</h3><p>{vehicle.description}</p></div><span className="lineup-enter"><ArrowUpRight size={20}/></span></div>
          <span className="lineup-index">0{index + 1}</span>
        </button>)}</div>
        {audioNotice && <p className="micro-label" role="status">{audioNotice}</p>}
      </section>

      <section className="identity-strip">
        <div className="identity-top"><span className="micro-label"><i/> DIGITAL DRIVER CARD / VERIFIED DETAILS ONLY</span><span className="identity-id">SG — PROFILE 001</span></div>
        <div className="identity-main"><div className="identity-name"><h2>{profile.name.toUpperCase()}.</h2><p>{profile.role}</p><span>{profile.location.toUpperCase()} &nbsp;·&nbsp; {profile.tagline}</span></div><div className="identity-credentials"><div><small>EDUCATION</small><b>{profile.education.toUpperCase()}</b></div><div><small>ACADEMIC SCORE</small><b>{profile.cgpa} <i>/ 10</i></b></div><div><small>FOCUS</small><b>JAVA / BACKEND / CLOUD</b></div></div><button className="identity-open" onClick={() => { setPreview('about'); openSection('about'); }}>OPEN DRIVER CARD <ArrowUpRight size={17}/></button></div>
      </section>
      <section className="closing-line"><span>THE MACHINE IS ONLY AS GOOD AS THE MIND BEHIND IT.</span><span>SASANK'S GARAGE <b>© 2026</b></span></section>
    </> : <section className="detail-v2" id={active}>
      <div className="detail-topline"><button className="back-to-grid" onClick={returnToGarage}><ArrowLeft size={15}/> RETURN TO GARAGE</button><span>SG / PORTFOLIO SYSTEM / {activeVehicle.number}</span><span className="detail-status"><i/> SYSTEM ONLINE</span></div>
      <div className="detail-heading"><div><span className="micro-label">{activeVehicle.number} — {activeVehicle.type}</span><h1>{active === 'about' ? <>THE <em>DRIVER.</em></> : active === 'experience' ? <>RACE <em>HISTORY.</em></> : <>THE BUILD <em>ARCHIVE.</em></>}</h1><p>{activeVehicle.description}</p></div><div className="detail-vehicle"><VehiclePhoto vehicle={activeVehicle} className="vehicle-photo detail-photo"/><span>{activeVehicle.name}</span></div></div>
      {active === 'about' && <div className="detail-grid-v2 about-detail-v2">
        <article className="data-panel profile-panel-v2"><div className="panel-topline"><span>DRIVER DOSSIER / 001</span><span>PERSONAL PROFILE</span></div><h2>{profile.name}</h2><p className="profile-role-v2">{profile.role}</p><p className="profile-summary-v2">{profile.summary}</p><div className="profile-facts"><div><small>EDUCATION</small><b>{profile.education}</b><span>{profile.college}</span><span>{profile.educationPeriod}</span></div><div><small>ACADEMIC SCORE</small><b>{profile.cgpa} / 10</b></div><div><small>LOCATION</small><b>{profile.location}</b></div></div><section className="profile-skills" aria-labelledby="profile-skills-title"><h3 id="profile-skills-title">TECHNICAL SKILLS</h3><div className="profile-skill-groups">{skills.map(group => <div className="profile-skill-group" key={group.category}><h4>{group.category}</h4><p>{group.items.join(' · ')}</p></div>)}</div></section>{profile.resume ? <a className="resume-placeholder" href={profile.resume} download><Download size={15}/> RESUME <span>DOWNLOAD RESUME PDF</span></a> : <div className="resume-placeholder is-placeholder"><Download size={15}/> RESUME <span>ADD /PUBLIC/RESUME.PDF AND SET THE PATH IN PORTFOLIO.TS</span></div>}</article>
        <article className="data-panel connect-panel-v2"><div className="panel-topline"><span>PIT RADIO / CONTACT</span><span>CHANNEL 01</span></div><h3>LET'S<br/><em>CONNECT.</em></h3><p>Have an interesting problem, collaboration or opportunity in mind?</p>{profile.email ? <a href={`mailto:${profile.email}`}><Mail size={17}/><span><small>EMAIL</small>{profile.email}</span><ArrowUpRight size={16}/></a> : <div className="contact-placeholder"><Mail size={17}/><span><small>EMAIL</small>ADD EMAIL IN src/data/portfolio.ts</span></div>}{profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/><span><small>LINKEDIN</small>VIEW PROFILE</span><ArrowUpRight size={16}/></a> : <div className="contact-placeholder"><Linkedin size={17}/><span><small>LINKEDIN</small>ADD PROFILE URL IN portfolio.ts</span></div>}{profile.github ? <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/><span><small>GITHUB</small>VIEW PROFILE</span><ArrowUpRight size={16}/></a> : <div className="contact-placeholder"><Github size={17}/><span><small>GITHUB</small>ADD PROFILE URL IN portfolio.ts</span></div>}</article>
      </div>}
      {active === 'experience' && <div className="experience-list-v2">{experience.map((item, i) => <article className="data-panel experience-v2" key={item.company}><div className="experience-ordinal">0{i + 1}<span> / CAREER</span></div><div className="experience-body"><div className="panel-topline"><span>{item.period}</span><span>PROFESSIONAL EXPERIENCE</span></div><h2>{item.company}</h2><h3>{item.title}</h3><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div><div className="experience-stamp">{item.company === 'Netradyne' ? 'CURRENT' : 'PREVIOUS'}<b>ROLE</b></div></article>)}</div>}
      {active === 'projects' && <div className="project-grid-v2">{projects.map((project, i) => <article className="data-panel project-v2" key={project.name}><div className="project-v2-top"><span>0{i + 1} / BUILD</span><span>{project.category}</span></div><div className="project-symbol">{i === 0 ? <Crosshair size={29}/> : i === 1 ? <Gauge size={29}/> : <Cpu size={29}/>}</div><h2>{project.name}</h2><p>{project.description}</p><div className="project-tech">{project.stack}</div><div className="project-v2-footer"><span>{project.status}</span>{project.link && <a href={project.link} target="_blank" rel="noreferrer">VIEW PUBLICATION <ArrowUpRight size={14}/></a>}</div></article>)}</div>}
      <div className="detail-bottom-nav"><span>END OF FILE / SASANK'S GARAGE</span><div>{navItems.filter(item => item.id !== active).map(item => <button key={item.id} onClick={() => openSection(item.id)}>{item.label.toUpperCase()} <ArrowRight size={14}/></button>)}</div></div>
    </section>}

    <footer className="footer-v2"><span>© 2026 SASANK'S GARAGE</span><span>BUILT WITH CURIOSITY <b>✳</b></span><span>ENGINEERING BEYOND LIMITS / END TRANSMISSION</span></footer>
    <div className="lighting-readout" aria-live="polite"><i/>{mode === 'night' ? 'NIGHT SESSION' : 'DAY SESSION'} <span>· CABIN AMBIENT {cabinAmbient ? 'ON' : 'OFF'} · HEADLIGHTS {headlights ? 'ON' : 'OFF'}</span></div>
  </main>;
}
