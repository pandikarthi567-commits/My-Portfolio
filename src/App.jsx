import Ascent from "./components/Ascent";
import { MountainSnow, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { ENGINEER_CODE_SNIPPET, FEATURED_WORK, JOURNEY_MILESTONES, PROFILE, SIDE_PROJECTS, SKILL_NOTEBOOK_PAGES } from "./data/portfolioData";
import { CERTIFICATE_DETAILS, EDUCATION_HISTORY, PRACTICE_AREAS, PROJECT_DETAILS, SKILL_DETAILS, WORK_HISTORY } from "./data/portfolioDetails";
import resume from "./assets/KARTHIK RESUME.pdf";
import "./portfolio.css";
import "./ascent.css";

const navigation = [["Home", "#top"], ["About", "#about"], ["Journey", "#journey"], ["Résumé", "#experience"], ["Portfolio", "#work"], ["Contact", "#contact"]];
const phoneHref = `tel:${PROFILE.phone.replaceAll(" ", "")}`;
const emailHref = `mailto:${PROFILE.email}`;

function PanelNav() {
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
    window.addEventListener("scroll", highlight);
    return () => window.removeEventListener("scroll", highlight);
  }, []);
  return (
    <header className="panel-nav">
      <a href="#top" className="mark" aria-label="Karthik P home"><MountainSnow size={31} /> KP</a>
      <nav aria-label="Main navigation">
        {navigation.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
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
      <a href={PROFILE.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
      <a href={PROFILE.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
      <a href={PROFILE.whatsapp} aria-label="WhatsApp" target="_blank" rel="noreferrer"><FaWhatsapp /></a>
      <a href={emailHref} aria-label="Email"><Mail size={18} /></a>
    </div>
  );
}

function Hero() {
  return (
    <section className="frame cover" id="top" aria-labelledby="hero-title">
      <div className="cover-copy">
        <span className="trail-label">01  /  Base camp</span>
        <h1 id="hero-title">{PROFILE.name}<strong>.</strong></h1>
        <p>{PROFILE.role}</p>
        <div className="hero-intro">{PROFILE.tagline}</div>
        <div className="cover-actions">
          <a href="#work">View portfolio <ArrowUpRight size={17}/></a>
          <a href="#experience">Résumé</a>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><ArrowDown size={17}/> Scroll to climb</a>
      <SocialLinks />
    </section>
  );
}

function About() {
  return (
    <section className="frame about-panel" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <img className="about-portrait" src="/profile.jpg" alt="Karthik P" loading="lazy" />

        <div><span className="trail-label">02  /  Foothills</span><h2 className="panel-title" id="about-title">About</h2></div>
        <a href={emailHref}>{PROFILE.email}</a>
        <div className="about-details">
          <p>{PROFILE.summary}</p>
          <p className="about-history">I earned a B.Sc in Computer Science at V.H.N.S.N College. At NavaNala Technologies, I develop Windows applications with C#, .NET, and Oracle SQL. During my internship at DCE Technology, I built MERN applications and integrated Python NLP for recruitment automation.</p>
          <h3>Core technologies</h3>
          <Tags items={PROFILE.coreStack} />
          <details className="detail-disclosure">
            <summary>Developer profile in JavaScript</summary>
            <pre className="project-terminal">{ENGINEER_CODE_SNIPPET}</pre>
          </details>
          <details className="detail-disclosure">
            <summary>Areas of expertise</summary>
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
        <span className="trail-label">03 / The approach</span>
        <h2 className="panel-title" id="journey-title">Career journey</h2>
        <ol className="career-route">
          {JOURNEY_MILESTONES.map(({ year, role, place, summary, highlights, type }) => (
            <li key={year}>
              <div className="route-date"><time>{year}</time> {type}</div>
              <h3>{role}</h3>
              <p className="route-place">{place}</p>
              <p>{summary}</p>
              <details className="detail-disclosure">
                <summary>Highlights from {year}</summary>
                <DetailList items={highlights} />
              </details>
            </li>
          ))}
        </ol>
        <a className="text-link" href="#experience">Explore my résumé <ArrowDown size={15} /></a>
      </div>
    </section>
  );
}

function SkillGroup({ group }) {
  return (
    <div className="resume-group">
      <h3>{group.pageTitle}</h3>
      <p className="skill-intro">{group.subtitle}</p>
      <ul className="skill-list">
        {group.items.map(({ name, level, tag }) => (
          <li key={name}>
            <span>{name}<small>{tag}</small></span>
            <meter min="0" max="100" value={level} aria-label={name} />
          </li>
        ))}
      </ul>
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
          <h4>{role ?? degree}</h4>
          <p>{company ?? institution} · {location}</p>
          <p>{period} · {type ?? status}{score && ` · ${score}`}</p>
          <details className="detail-disclosure">
            <summary>{badge ?? "Coursework and activities"}</summary>
            <DetailList items={points} />
            {tech && <Tags items={tech} />}
          </details>
        </li>
      ))}
    </ul>
  );
}

function Resume() {
  const reduceMotion = useReducedMotion();
  const [frontend, backend, analytics, tools] = SKILL_NOTEBOOK_PAGES;
  return (
    <section className="frame resume-panel" id="experience" aria-labelledby="resume-title">
      <div className="panel-content">
        <div className="panel-heading">
          <div><span className="trail-label">04  /  High pass</span><h2 className="panel-title" id="resume-title">Résumé</h2></div>
          <div className="resume-actions">
            <a className="text-link" href="#skills">Skills</a>
            <a className="text-link" href="#education">Education</a>
            <a className="text-link" href="#certifications">Certifications</a>
            <a className="text-link" href={resume} download><Download size={15} /> Download PDF</a>
          </div>
        </div>
        <div className="resume-columns">
          <div><SkillGroup group={frontend} /><SkillGroup group={backend} /></div>
          <div>
            <div className="resume-group"><h3>Experience</h3><History entries={WORK_HISTORY} /></div>
            <div className="resume-group" id="education"><h3>Education</h3><History entries={EDUCATION_HISTORY} /></div>
          </div>
          <div>
            <SkillGroup group={analytics} /><SkillGroup group={tools} />
          </div>
        </div>
        <section className="certifications" id="skills" aria-labelledby="skills-title">
          <h3 className="subheading" id="skills-title">Skills and tools</h3>
          <div className="skill-detail-grid">
            {SKILL_DETAILS.map(({ name, items }) => (
              <details className="detail-disclosure detail-card" key={name}>
                <summary>{name}</summary>
                <dl className="skill-details">
                  {items.map(({ name: skill, level, tag, points }) => (
                    <div key={skill}>
                      <dt>{skill}</dt>
                      <dd>{level} · {tag}{points.length > 0 && <DetailList items={points} />}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            ))}
          </div>
        </section>
        <section className="certifications" id="certifications" aria-labelledby="certifications-title">
          <h3 className="subheading" id="certifications-title">Certifications & achievements</h3>
          <ul className="certificate-grid">
            {CERTIFICATE_DETAILS.map(({ id, title, issuer, organization, date, status, image, certId, description, skills }, index) => (
              <motion.li
                className="certificate-card"
                key={id}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : (index % 3) * 0.08 }}
              >
                <div className="certificate-preview">
                  <img src={image} alt={`Certificate preview for ${title}`} loading="lazy" decoding="async" />
                </div>
                <div className="certificate-content">
                  <h4>{title}</h4>
                  <p>{issuer}</p>
                  {organization && <p>{organization}</p>}
                  <p>{date} · {status}</p>
                  {certId && <p>Certificate ID {certId}</p>}
                  <p className="detail-description">{description}</p>
                  <Tags items={skills} label="Certificate topics" />
                  <a className="text-link" href={image} target="_blank" rel="noreferrer" aria-label={`View certificate for ${title}`}>
                    View certificate <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

function Tags({ items, label = "Technologies" }) {
  return <ul className="flex flex-wrap gap-2" aria-label={label}>{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}

function ProjectCard({ project }) {
  const title = project.title ?? project.name;
  const details = PROJECT_DETAILS[project.image];
  return (
    <article className="project-card" id={`project-${project.id}`}>
      <div className="project-image"><img src={project.image} alt={`Screenshot of ${title}`} loading="lazy" /></div>
      <div className="project-info">
        <p className="eyebrow">{project.eyebrow ?? project.badge}</p>
        <h3>{title}</h3>
        <p className="project-period">{project.period}</p>
        <p className="project-summary">{project.solution ?? project.summary}</p>
        <Tags items={project.stack} />
        {details && <details className="detail-disclosure">
          <summary>Project details</summary>
          <p>{details.domain}</p>
          {project.problem && <p>{project.problem}</p>}
          <DetailList items={details.description} />
          <Tags items={details.technologies} />
          {project.metrics && <dl className="project-metrics">
            {project.metrics.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>}
          {project.terminalLines && <pre className="project-terminal">{project.terminalLines.map(({ prompt, output }) => `> ${prompt}\n${output}`).join("\n\n")}</pre>}
        </details>}
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View source for ${title}`}><FaGithub size={17} /> Source</a>
          {project.live && project.live !== "#" && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open live demo for ${title}`}>Live demo <ArrowUpRight size={16} /></a>}
        </div>
      </div>
    </article>
  );
}


function Work() {
  const [category, setCategory] = useState("all");
  const matches = project => category === "all" || project.category === category;
  const featured = FEATURED_WORK.filter(matches);
  const side = SIDE_PROJECTS.filter(matches);
  return (
    <section className="frame work-panel" id="work" aria-labelledby="work-title">
      <div className="panel-content">
        <div className="panel-heading">
          <div><span className="trail-label">05  /  Ridgeline</span><h2 className="panel-title" id="work-title">Portfolio</h2></div>
          <a className="text-link" href={PROFILE.github} target="_blank" rel="noreferrer">View GitHub <ArrowUpRight size={16} /></a>
        </div>
        <div className="work-filter" role="group" aria-label="Filter projects">
          {[["all", "All"], ["web", "Web"], ["ml", "Machine learning"]].map(([id, label]) =>
            <button key={id} aria-pressed={category === id} onClick={() => setCategory(id)}>{label}</button>
          )}
          <span role="status">{featured.length + side.length} projects</span>
        </div>
        {[[featured, "Featured projects"], [side, "Side projects"]].map(([projects, heading]) =>
          projects.length > 0 && <section key={heading}>
            <h3 className="subheading">{heading}</h3>
            <div className="project-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
          </section>
        )}
      </div>
    </section>
  );
}

function Contact() {
  function openEmailDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get("name")}`);
    const body = encodeURIComponent(`Name: ${fields.get("name")}\nEmail: ${fields.get("email")}\n\n${fields.get("message")}`);
    window.location.href = `${emailHref}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="frame contact-page" id="contact" aria-labelledby="contact-title">
      <div className="panel-content">
        <div><span className="trail-label">06  /  Summit</span><h2 className="panel-title" id="contact-title">Contact</h2></div>
        <p className="contact-availability">{PROFILE.availability}</p>
        <div className="contact-grid">
          <a href={emailHref}><Mail size={20} /><span>Email<small>{PROFILE.email}</small></span></a>
          <a href={phoneHref}><Phone size={20} /><span>Phone<small>{PROFILE.phone}</small></span></a>
          <a href={PROFILE.whatsapp} target="_blank" rel="noreferrer"><FaWhatsapp size={20} /><span>WhatsApp<small>Message Karthik</small></span></a>
          <div><MapPin size={20} /><span>Location<small>{PROFILE.location}</small></span></div>
        </div>
        <div className="contact-profiles">
          <a href={PROFILE.github} target="_blank" rel="noreferrer"><FaGithub /> GitHub <ArrowUpRight size={15} /></a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn <ArrowUpRight size={15} /></a>
        </div>
        <form className="contact-form" onSubmit={openEmailDraft} aria-labelledby="message-title">
          <h3 className="subheading" id="message-title">Send a message</h3>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button type="submit">Open email draft <ArrowUpRight size={15} /></button>
        </form>
      </div>
    </section>
  );
}

export default function App() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("main-content").focus();
      }}>Skip to content</a>
      <Ascent />
      <PanelNav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Journey />
        <Resume />
        <Work />
        <Contact />
      </main>
      <footer className="portfolio-footer">
        <div><p>© {new Date().getFullYear()} {PROFILE.name}</p><a href={emailHref}>{PROFILE.email}</a></div>
        <SocialLinks />
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
