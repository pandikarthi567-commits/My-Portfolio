import { lazy, Suspense, useState } from "react";
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, Mail, MapPin, Menu, Pause, Play, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { CERTIFICATIONS, FEATURED_WORK, JOURNEY_MILESTONES, PROFILE, SIDE_PROJECTS, SKILL_NOTEBOOK_PAGES } from "./data/portfolioData";
import ProjectTilt from "./components/ProjectTilt";
import Section3DWrapper from "./components/Section3DWrapper";
import resume from "./assets/KARTHIK RESUME.pdf";
import portrait from "./assets/profile.jpg";
import "./landscape.css";

const LandscapeScene = lazy(() => import("./components/LandscapeScene"));
const heroFilm = import.meta.env.VITE_HIGGSFIELD_HERO_VIDEO;
const navigation = [["Work", "#work"], ["About", "#about"], ["Experience", "#experience"]];

function Brand() {
  return <a href="#top" className="brand"><span className="brand-icon" aria-hidden="true">K<span>.</span></span> Karthik<span className="brand-period">.</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="shell site-header">
      <Brand />
      <button type="button" className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav id="site-nav" aria-label="Main navigation" className={open ? "site-nav open" : "site-nav"} onKeyDown={(event) => { if (event.key === "Escape") setOpen(false); }}>
        {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contact" className="nav-contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(-1);
  const [playing, setPlaying] = useState(true);
  const [showFilm, setShowFilm] = useState(false);
  const [filmFailed, setFilmFailed] = useState(false);
  const project = FEATURED_WORK[active];
  return (
    <section className="hero landscape-hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>
          <p className="availability"><span /> Available for work</p>
          <h1 id="hero-title">Karthik P<span>.</span></h1>
          <p className="hero-role">Full-Stack & Software Developer</p>
          <p className="hero-description">I build web applications, enterprise .NET software, and Python tools for machine learning.</p>
          <div className="flex flex-wrap items-center gap-3">
            <a className="button primary" href="#work">Explore my work <ArrowDown size={17} /></a>
            <a className="button secondary" href={resume} target="_blank" rel="noreferrer">Résumé <ArrowDownToLine size={17} /></a>
          </div>
        </motion.div>
        <div className="landscape-art">
          <div className="landscape-fallback" aria-hidden="true"><i /><i /><i /></div>
          {showFilm && !reduceMotion ? (
            <video className="landscape-film" src={heroFilm} autoPlay loop playsInline muted aria-hidden="true" onError={() => { setFilmFailed(true); setShowFilm(false); }} />
          ) : (
            <Suspense fallback={null}><LandscapeScene active={active} playing={playing} /></Suspense>
          )}
          <div className="hero-shade" aria-hidden="true" />
        </div>
        <div className="scene-console">
          <div className="scene-panel" aria-live="polite">
            <p className="eyebrow">Featured projects</p>
            {project ? <a className="scene-project" href={`#project-${project.id}`}>{project.title} <ArrowUpRight size={17} /></a> : <p className="scene-hint">Select a project to explore the scene.</p>}
          </div>
          <div className="scene-controls">
            {FEATURED_WORK.map((item, index) => (
              <button type="button" key={item.id} className="scene-select" onClick={() => { setShowFilm(false); setActive(active === index ? -1 : index); }} aria-pressed={active === index} aria-label={item.title}>
                <span style={{ "--project-color": ["#b099ff", "#63efd1", "#ffa1db"][index] }} />0{index + 1}
              </button>
            ))}
            {!reduceMotion && <button type="button" className="scene-icon" aria-label={playing ? "Pause scene" : "Play scene"} onClick={() => { setShowFilm(false); setPlaying(!playing); }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
            {heroFilm && !filmFailed && !reduceMotion && <button type="button" className="scene-select" aria-pressed={showFilm} onClick={() => setShowFilm(!showFilm)}>Film</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Tags({ items }) {
  return <ul className="flex flex-wrap gap-2" aria-label="Technologies">{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project }) {
  const title = project.title ?? project.name;
  return (
    <Section3DWrapper className="project-reveal">
      <ProjectTilt>
      <article className="project-card" id={`project-${project.id}`}>
        <div className="project-image"><img src={project.image} alt={`Screenshot of ${title}`} loading="lazy" /></div>
        <div className="project-info">
          <p className="eyebrow">{project.eyebrow ?? project.badge}</p>
          <h3>{title}</h3>
          <p className="project-summary">{project.solution ?? project.summary}</p>
          <Tags items={project.stack} />
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View source for ${title}`}><FaGithub size={17} /> Source</a>
            {project.live && project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open live demo for ${title}`}>Live demo <ArrowUpRight size={16} /></a>}
          </div>
        </div>
      </article>
      </ProjectTilt>
    </Section3DWrapper>
  );
}

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Section3DWrapper><Hero /></Section3DWrapper>
        <div className="stack-strip">
          <div className="shell stack-inner"><span className="eyebrow">Core stack</span><ul>{PROFILE.coreStack.map((item) => <li key={item}>{item}</li>)}</ul></div>
        </div>
        <section className="shell section" id="work">
          <Section3DWrapper><div className="section-heading"><div><p className="eyebrow">Portfolio</p><h2>Selected work<span>.</span></h2></div><a className="text-link" href={PROFILE.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={17} /></a></div></Section3DWrapper>
          <div className="project-grid">{FEATURED_WORK.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
          <Section3DWrapper><h3 className="subheading">Side projects</h3></Section3DWrapper>
          <div className="project-grid">{SIDE_PROJECTS.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>
        <section className="shell section about" id="about">
          <Section3DWrapper><div className="about-intro">
            <img src={portrait} alt="Karthik P" loading="lazy" />
            <div><p className="eyebrow">About me</p><h2>Hi, I’m Karthik<span>.</span></h2><p className="body-copy">{PROFILE.summary}</p><p className="location"><MapPin size={16} /> {PROFILE.location}</p></div>
          </div></Section3DWrapper>
          <div className="skills-grid">
            {SKILL_NOTEBOOK_PAGES.map(({ pageTitle, items }) => <Section3DWrapper key={pageTitle}><div className="skill-card"><h3>{pageTitle}</h3><Tags items={items.map(({ name }) => name)} /></div></Section3DWrapper>)}
          </div>
        </section>
        <section className="shell section" id="experience">
          <Section3DWrapper><div className="section-heading"><div><p className="eyebrow">Career & education</p><h2>My journey<span>.</span></h2></div></div></Section3DWrapper>
          <div className="timeline">
            {[...JOURNEY_MILESTONES].reverse().map((step) => <Section3DWrapper key={step.year}><article><time>{step.year}</time><div><h3>{step.role}</h3><p className="place">{step.place}</p><p className="body-copy">{step.summary}</p></div></article></Section3DWrapper>)}
          </div>
          <Section3DWrapper><h3 className="subheading">Certifications</h3></Section3DWrapper>
          <div className="certificate-grid">{CERTIFICATIONS.map((certificate) => <Section3DWrapper key={certificate.id}><a href={certificate.image} target="_blank" rel="noreferrer"><span>{certificate.title}<small>{certificate.issuer} · {certificate.status}</small></span><ArrowUpRight size={17} /></a></Section3DWrapper>)}</div>
        </section>
        <section className="shell section" id="contact">
          <Section3DWrapper><div className="contact-panel">
            <div><p className="eyebrow">Get in touch</p><h2>Let’s work together<span>.</span></h2><p className="body-copy">{PROFILE.email}</p></div>
            <a className="button primary" href={`mailto:${PROFILE.email}`}><Mail size={17} /> Email me <ArrowRight size={17} /></a>
          </div>
          </Section3DWrapper>
          <Section3DWrapper><div className="contact-links">
            <a href={PROFILE.github} target="_blank" rel="noreferrer"><FaGithub size={17} /> GitHub</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><FaLinkedin size={17} /> LinkedIn</a>
            <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={16} /></a>
          </div></Section3DWrapper>
        </section>
      </main>
      <footer className="footer"><div className="shell"><Brand /><small>© {new Date().getFullYear()} Karthik P</small><a href="#top">Back to top ↑</a></div></footer>
    </div>
  );
}
