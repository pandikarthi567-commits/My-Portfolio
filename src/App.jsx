import { AppLabels as labels } from "./data/interfaceData";
import { emailDraft } from "./data/contactData";
import { skillIconNames, skillAliases, SKILL_NOTEBOOK_PAGES } from "./data/skillsData";
import { portfolioProjects, projectFilters } from "./data/projectsData";
import { navigation, sectionNames, stages } from "./data/navigationData";
import { initials, PROFILE } from "./data/profileData";
import { resume } from "./data/resumeData";
import { ENGINEER_CODE_SNIPPET } from "./data/studioData";
import { JOURNEY_MILESTONES } from "./data/journeyData";
import { EDUCATION_HISTORY } from "./data/educationData";
import { PRACTICE_AREAS } from "./data/aboutData";
import { WORK_HISTORY } from "./data/experienceData";
import FlipCard from "./components/cards/FlipCard";
import { PortfolioCertificates } from "./components/sections/Certifications";
import { PracticalSkills, SkillIcon } from "./components/sections/Skills";
import { SiFramer, SiScikitlearn, SiPandas, SiStreamlit, SiVercel } from "react-icons/si";
import { Rotate3D, ScanEye } from "lucide-react";
import Ascent from "./components/climbing/Ascent";
import { MountainSnow, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { ArrowRight, BriefcaseBusiness, FileText, Award, ImageIcon, Globe, ArrowUp, Download, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import "./portfolio.css";
import "./ascent.css";

const phoneHref = `tel:${PROFILE.phone.replaceAll(" ", "")}`;
const emailHref = `mailto:${PROFILE.email}`;

function ActionLabel({ icon: Icon, children }) {
  return (
    <>
      <span className="action-icon" aria-hidden="true"><Icon size={13} /></span>
      <span className="action-label">{children}</span>
      <ArrowRight className="action-arrow" aria-hidden="true" size={15} />
    </>
  );
}

function PanelNav() {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const links = document.querySelectorAll(".panel-nav nav a");
    function highlight() {
      const active = navigation.findLastIndex(([, id]) =>
        document.querySelector(id).getBoundingClientRect().top <= innerHeight * .4);
      links.forEach((link, i) => {
        if (i === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    highlight();
    window.addEventListener("resize", highlight);
    window.addEventListener("scroll", highlight);
    return () => {
      window.removeEventListener("scroll", highlight);
      window.removeEventListener("resize", highlight);
    };
  }, []);
  return (
    <header className="panel-nav" onKeyDown={event => { if (event.key === "Escape") setExpanded(false); }}>
      <a href="#top" onClick={() => setExpanded(false)} className="mark" aria-label={PROFILE.name + " home"}><MountainSnow size={31} /> {initials}</a>
      <button className="section-toggle" aria-expanded={expanded} aria-controls="section-links" onClick={() => setExpanded(!expanded)}>
        {expanded ? labels.close : labels.sections}
      </button>
      <nav id="section-links" data-expanded={expanded} aria-label={labels.mainNavigation}>
        {navigation.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setExpanded(false)}>{label}</a>
        ))}
      </nav>
      <a className="panel-phone" aria-label={`Call ${PROFILE.phone}`} href={phoneHref}>
        <Phone size={13} aria-hidden="true" /> <span>{PROFILE.phone}</span>
      </a>
    </header>
  );
}

function SocialLinks() {
  return (
    <div className="social-links">
      <a href={PROFILE.github} aria-label={labels.gitHub} target="_blank" rel="noreferrer"><FaGithub /></a>
      <a href={PROFILE.linkedin} aria-label={labels.linkedIn} target="_blank" rel="noreferrer"><FaLinkedin /></a>
      <a href={PROFILE.whatsapp} aria-label={labels.whatsApp} target="_blank" rel="noreferrer"><FaWhatsapp /></a>
      <a href={emailHref} aria-label={labels.email}><Mail size={18} /></a>
    </div>
  );
}

function Hero() {
  return (
    <section className="frame cover" id="top" aria-labelledby="hero-title">
      <div className="cover-copy">
        <span className="trail-label">{stages[1]}</span>
        <h1 id="hero-title" aria-label={PROFILE.signature}>{PROFILE.name}<strong>.</strong></h1>
        <p>{PROFILE.role}</p>
        <div className="hero-intro">{PROFILE.tagline}</div>
        <div className="cover-actions">
          <a href="#work"><ActionLabel icon={BriefcaseBusiness}>{labels.viewPortfolio}</ActionLabel></a>
          <a href="#employment"><ActionLabel icon={FileText}>{labels.resume}</ActionLabel></a>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={17}/>{labels.scrollToClimb}</a>
      <SocialLinks />
    </section>
  );
}

function About() {
  return (
    <section className="frame about-panel" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <img className="about-portrait" src={PROFILE.portrait} alt={PROFILE.name} loading="lazy" />

        <div><span className="trail-label">{stages[2]}</span><h2 className="panel-title" id="about-title">{sectionNames["#about"]}</h2></div>
        <a href={emailHref}>{PROFILE.email}</a>
        <div className="about-details">
          <p>{PROFILE.summary}</p>
          <p className="about-history">{PROFILE.history}</p>
          <h3>{labels.coreTechnologies}</h3>
          <Tags items={PROFILE.coreStack} />
          <details open className="detail-disclosure">
            <summary>{labels.developerProfileInJavaScript}</summary>
            <pre className="project-terminal">{ENGINEER_CODE_SNIPPET}</pre>
          </details>
          <details open className="detail-disclosure">
            <summary>{labels.areasOfExpertise}</summary>
            {PRACTICE_AREAS.map(({ title, desc }) => <div key={title}><h3>{title}</h3><p>{desc}</p></div>)}
          </details>
        </div>
        <div className="about-location"><MapPin size={15} aria-hidden="true" /> {PROFILE.location}</div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="frame" id="journey" aria-labelledby="journey-title">
      <div className="panel-content">
        <span className="trail-label">{stages[3]}</span>
        <h2 className="panel-title" id="journey-title">{sectionNames["#journey"]}</h2>
        <ol className="career-route">
          {JOURNEY_MILESTONES.map(({ year, role, place, summary, highlights, type }) => (
            <li key={year}>
              <div className="route-date"><time>{year}</time> {type}</div>
              <h3>{role}</h3>
              <p className="route-place">{place}</p>
              <p>{summary}</p>
              <details open className="detail-disclosure">
                <summary>{labels.highlightsFrom}{year}</summary>
                <DetailList items={highlights} />
              </details>
            </li>
          ))}
        </ol>
        <a className="text-link" href="#employment"><ActionLabel icon={FileText}>{labels.exploreResume}</ActionLabel></a>
      </div>
    </section>
  );
}

const extraIcons = { SiFramer, SiScikitlearn, SiPandas, SiStreamlit, ScanEye, SiVercel };

function SkillCard({ item: { name, level, tag, points = [] } }) {
  const Icon = extraIcons[skillIconNames[name]];
  const rating = typeof level === "number";
  const [flipped, setFlipped] = useState(false);
  return (
    <FlipCard
      className="portfolio-skill"
      width={136} height={120} radius={12}
      background="#102438" tiltMax={7} hoverScale={1.025} shadow={false}
      flipped={flipped} onFlipChange={setFlipped}
      ariaLabel={flipped ? [name, rating ? level + "%" : level, tag, ...points].join(". ") : name + " — flip for details"}
      front={
        <div className="skill-face skill-front">
          {Icon ? <Icon size={34} /> : <SkillIcon name={skillAliases[name] ?? name} />}
          <strong>{name}</strong>
        </div>
      }
      back={
        <div className="skill-face skill-back">
          <strong>{name}</strong>
          <span>{rating ? level + "%" : level} · {tag}</span>
          {rating && <meter min="0" max="100" value={level} aria-label={name} />}
          {points.length > 0 && <DetailList items={points} />}
        </div>
      }
    />
  );
}

function SkillGroup({ group }) {
  return (
    <div className="resume-group">
      <h3>{group.pageTitle}</h3>
      <p className="skill-intro">{group.subtitle}</p>
      <div className="flip-skills">
        {group.items.map(item => <SkillCard key={item.name} item={item} />)}
      </div>
    </div>
  );
}

function DetailList({ items }) {
  return <ul className="detail-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function History({ entries }) {
  return (
    <ul className="history-list">
      {entries.map(({ role, degree, company, institution, location, period, type, badge, score, status, points, tech }) => (
        <li key={role ?? degree}>
          {badge && <span className="eyebrow">{badge}</span>}
          <h4>{role ?? degree}</h4>
          <p>{company ?? institution} · {location}</p>
          <p className="history-period">{period} · {type ?? status}{score && <strong> · {score}</strong>}</p>
          <details open className="detail-disclosure">
            <summary>{badge ? labels.responsibilitiesAndTools : labels.courseworkAndActivities}</summary>
            <DetailList items={points} />
            {tech && <Tags items={tech} />}
          </details>
        </li>
      ))}
    </ul>
  );
}

function ResumeSection({ id, stage, next, children }) {
  const titleId = id + "-title";
  return (
    <section className="frame resume-panel" id={id} aria-labelledby={titleId}>
      <div className="panel-content">
        <span className="trail-label">{stage}</span>
        <div className="panel-heading">
          <h2 className="panel-title" id={titleId}>{sectionNames["#" + id]}</h2>
          {id === "employment" && (
            <a className="text-link" href={resume} download><ActionLabel icon={Download}>{labels.downloadPDF}</ActionLabel></a>
          )}
        </div>
        {children}
        <a className="text-link resume-next" href={next}><ActionLabel icon={ArrowDown}>{sectionNames[next]}</ActionLabel></a>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <ResumeSection id="skills" stage={stages[6]} next="#work">
      <p className="flip-hint">{labels.flipHint}</p>
      <div className="skill-overview">
        {SKILL_NOTEBOOK_PAGES.map(group => <SkillGroup key={group.pageTitle} group={group} />)}
      </div>
      <h3 className="subheading">{labels.practicalExperience}</h3>
      <PracticalSkills SkillCard={SkillCard} />
    </ResumeSection>
  );
}

function CertificateCard({ certificate }) {
  const [open, setOpen] = useState(false);
  const { title, issuer, organization, date, status, image, certId, description, skills } = certificate;
  return (
    <li className="credential">
      <div className="credential-turn" data-open={open}>
        <button type="button" className="credential-front" inert={open}
          onClick={() => setOpen(true)} aria-label={labels.showDetails(title)}>
          <img src={image} alt="" loading="lazy" />
          <strong>{title}</strong>
        </button>
        <div className="credential-back" inert={!open}>
          <button type="button" onClick={() => setOpen(false)}>{labels.back}</button>
          <div className="credential-copy" tabIndex={0}>
            <h3>{title}</h3>
            <p>{issuer}</p>
            {organization && <p>{organization}</p>}
            <p>{[date, status].filter(Boolean).join(" · ")}</p>
            {certId && <p>{labels.certificateID}{certId}</p>}
            <p>{description}</p>
            {skills?.length > 0 && <Tags items={skills} label={labels.certificateTopics} />}
          </div>
          <a className="text-link" href={image} target="_blank" rel="noreferrer"
            aria-label={labels.certificateLink(title)}><ActionLabel icon={Award}>{labels.viewCertificate}</ActionLabel></a>
        </div>
      </div>
    </li>
  );
}

function Tags({ items, label = labels.technologies }) {
  return <ul className="flex flex-wrap gap-2" aria-label={label}>{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const title = project.title ?? project.name;
  const details = project.details;
  return (
    <li className="credential" id={`project-${project.id}`}>
      <div className="credential-turn" data-open={open}>
        <button className="credential-front" type="button" inert={open}
          aria-label={labels.showDetails(title)} onClick={() => setOpen(true)}>
          <span className="project-cover">
            <img src={project.image} alt="" loading="lazy" />
          </span>
          <span className="project-caption">
            <strong>{title}</strong>
            <span className="project-flip-icon" aria-hidden="true"><Rotate3D size={20} /></span>
          </span>
        </button>
        <div className="credential-back" inert={!open}>
          <button type="button" onClick={() => setOpen(false)}>{labels.back}</button>
          <div className="credential-copy" tabIndex={0}>
            <p className="eyebrow">{project.eyebrow ?? project.badge}</p>
            <h3>{title}</h3>
            {project.period && <p className="project-period">{project.period}</p>}
            <p className="project-summary">{project.solution ?? project.summary}</p>
            <h4>{labels.technologies}</h4>
            <Tags items={project.stack} />
            {details && <details open className="detail-disclosure">
              <summary>{labels.featuresAndImplementation}</summary>
              <p className="project-domain">{details.domain}</p>
              {project.problem && <p><strong>{labels.problem}</strong> · {project.problem}</p>}
              {details.description.length > 0 && <DetailList items={details.description} />}
              {project.metrics && <dl className="project-metrics">
                {project.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>}
              {project.terminalLines && <><h4>{labels.exampleOutput}</h4><pre className="project-terminal">{project.terminalLines.map(({ prompt, output }) => `> ${prompt}\n${output}`).join("\n\n")}</pre></>}
            </details>}
            <a className="text-link" href={project.image} target="_blank" rel="noreferrer"><ActionLabel icon={ImageIcon}>{labels.viewScreenshot}</ActionLabel></a>
            {project.screenshots?.map(({ src, alt }) => (
              <a className="text-link" key={src} href={src} target="_blank" rel="noreferrer"><ActionLabel icon={ImageIcon}>{alt}</ActionLabel></a>
            ))}
          </div>
          <div className="project-actions">
            {project.github && project.github !== "#" && <a href={project.github} target="_blank" rel="noreferrer"><ActionLabel icon={FaGithub}>{labels.gitHub}</ActionLabel></a>}
            {project.live && project.live !== "#" ?
              <a href={project.live} target="_blank" rel="noreferrer"><ActionLabel icon={Globe}>{labels.liveDemo}</ActionLabel></a> :
              <button type="button" disabled title={labels.liveDemoUnavailable}>{labels.liveDemo}</button>}
          </div>
        </div>
      </div>
    </li>
  );
}

function Work() {
  const [category, setCategory] = useState("all");
  const projects = portfolioProjects.filter(project =>
    category === "all" || project.categories.includes(category));
  return (
    <section className="frame work-panel" id="work" aria-labelledby="work-title">
      <div className="panel-content">
        <div className="panel-heading">
          <div><span className="trail-label">{stages[7]}</span><h2 className="panel-title" id="work-title">{sectionNames["#work"]}</h2></div>
          <a className="text-link" href={PROFILE.github} target="_blank" rel="noreferrer"><ActionLabel icon={FaGithub}>{labels.viewGitHub}</ActionLabel></a>
        </div>
        <div className="work-filter" role="group" aria-label={labels.filterProjects}>
          {projectFilters.map(([id, label]) =>
            <button key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
          )}
          <span role="status">{projects.length}{labels.projects}</span>
        </div>
        <ul id="project-details">
          {projects.map(project => <ProjectCard key={project.id} project={project} />)}
        </ul>
      </div>
    </section>
  );
}

function Contact() {
  function openEmailDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    window.location.href = emailDraft(Object.fromEntries(fields));
  }

  return (
    <section className="frame contact-page" id="contact" aria-labelledby="contact-title">
      <div className="panel-content">
        <div><span className="trail-label">{stages[9]}</span><h2 className="panel-title" id="contact-title">{sectionNames["#contact"]}</h2></div>
        <div className="contact-availability resume-actions">
          <span>{PROFILE.availability}</span>
          <a className="text-link" href={resume} download><ActionLabel icon={Download}>{labels.downloadResume}</ActionLabel></a>
        </div>
        <div className="contact-grid">
          <a href={emailHref}><Mail size={20} /><span>{labels.email}<small>{PROFILE.email}</small></span></a>
          <a href={phoneHref}><Phone size={20} /><span>{labels.phone}<small>{PROFILE.phone}</small></span></a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp size={20} /><span>{labels.whatsApp}<small>{labels.message}{PROFILE.shortName}</small></span></a>
          <div><MapPin size={20} /><span>{labels.location}<small>{PROFILE.location}</small></span></div>
        </div>
        <div className="contact-profiles">
          <a href={PROFILE.github} target="_blank" rel="noreferrer"><ActionLabel icon={FaGithub}>{labels.gitHubAlt}{PROFILE.githubHandle}</ActionLabel></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><ActionLabel icon={FaLinkedin}>{labels.linkedInAlt}{PROFILE.linkedinHandle}</ActionLabel></a>
        </div>
        <form className="contact-form" onSubmit={openEmailDraft} aria-labelledby="message-title">
          <h3 className="subheading" id="message-title">{labels.sendAMessage}</h3>
          <label>{labels.name}<input name="name" autoComplete="name" required /></label>
          <label>{labels.email}<input name="email" type="email" autoComplete="email" required /></label>
          <label>{labels.messageAlt}<textarea name="message" rows={5} required /></label>
          <button type="submit"><ActionLabel icon={Mail}>{labels.openEmailDraft}</ActionLabel></button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const cards = document.querySelectorAll(
      ".about-copy, .panel-content, .career-route > li, .history-list > li, " +
      ".portfolio-skill, .credential, .contact-grid > *, .contact-form"
    );
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("card-enter");
        observer.unobserve(target);
      }
    });
    cards.forEach(card => observer.observe(card));

    // Filtering projects can mount fresh cards after the initial render.
    const updates = new MutationObserver(records => {
      for (const record of records) {
        record.removedNodes.forEach(node => {
          if (node instanceof Element) observer.unobserve(node);
        });
        record.addedNodes.forEach(node => {
          if (node instanceof Element && node.matches(".credential")) observer.observe(node);
        });
      }
    });
    updates.observe(document.getElementById("project-details"), { childList: true });
    return () => {
      updates.disconnect();
      observer.disconnect();
      cards.forEach(card => card.classList.remove("card-enter"));
    };
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const target = document.getElementById(hash === "experience" ? "employment" : hash);
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content").focus();
      }}>{labels.skipToContent}</a>
      <Ascent />
      <PanelNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <ResumeSection id="employment" stage={stages[4]} next="#education">
          <History entries={WORK_HISTORY} />
        </ResumeSection>
        <ResumeSection id="education" stage={stages[5]} next="#skills">
          <History entries={EDUCATION_HISTORY} />
        </ResumeSection>
        <Skills />
        <Work />
        <PortfolioCertificates CertificateCard={CertificateCard} />
        <Contact />
      </main>
      <footer className="portfolio-footer">
        <div><p>© {new Date().getFullYear()} {PROFILE.name}</p><a href={emailHref}>{PROFILE.email}</a></div>
        <SocialLinks />
        <a href="#top"><ActionLabel icon={ArrowUp}>{labels.backToTop}</ActionLabel></a>
      </footer>
    </div>
  );
}
