import { StudioPreviewLabels as labels, deskObjects, ENGINEER_CODE_SNIPPET } from "../../data/studioData";
import { SKILL_NOTEBOOK_PAGES } from "../../data/skillsData";
import { resume } from "../../data/resumeData";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { BookOpen, FileText, LampDesk, Monitor, Play, Pause, RotateCcw, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const StudioScene = lazy(() => import("./StudioScene"));
const heroFilm = import.meta.env.VITE_HIGGSFIELD_HERO_VIDEO;
const deskIcons = { Monitor, BookOpen, FileText };
const objects = deskObjects.map(item => ({ ...item, icon: deskIcons[item.icon] }));

function DeskDialog({ active, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    if (active) element.showModal();
    else element.close();
  }, [active]);

  return (
    <dialog className="desk-dialog" ref={dialog} aria-labelledby="desk-dialog-title" onClose={onClose}>
      <div className="desk-dialog-header">
        <h2 id="desk-dialog-title">{active?.title}</h2>
        <button type="button" aria-label={labels.closeDeskPreview} onClick={onClose}><X size={20} /></button>
      </div>
      {active?.id === "code" && <pre className="desk-code"><code>{ENGINEER_CODE_SNIPPET}</code></pre>}
      {active?.id === "skills" && (
        <div className="desk-notebook">
          {SKILL_NOTEBOOK_PAGES.map(({ pageTitle, items }) => (
            <section key={pageTitle}><h3>{pageTitle}</h3><ul>{items.map(({ name, tag }) => <li key={name}><strong>{name}</strong><span>{tag}</span></li>)}</ul></section>
          ))}
        </div>
      )}
      {active?.id === "resume" && (
        <>
          <iframe className="desk-resume" title={labels.resumeTitle} src={resume} />
          <a className="button primary" href={resume} target="_blank" rel="noreferrer">{labels.openResumePdf}</a>
        </>
      )}
    </dialog>
  );
}

export default function StudioPreview() {
  const reduceMotion = useReducedMotion();
  const [view, setView] = useState("studio");
  const [active, setActive] = useState(null);
  const [lampOn, setLampOn] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [showFilm, setShowFilm] = useState(false);
  const [filmFailed, setFilmFailed] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function select(id) {
    clearTimeout(timer.current);
    setShowFilm(false);
    setView(id);
    const selected = objects.find((item) => item.id === id);
    timer.current = setTimeout(() => setActive(selected), reduceMotion ? 0 : 560);
  }

  function reset() {
    clearTimeout(timer.current);
    setActive(null);
    setView("studio");
  }

  return (
    <div className="studio">
      <div className="studio-stage">
        <div className={lampOn ? "studio-backdrop" : "studio-backdrop dim"} aria-hidden="true">
          <i className="fallback-desk" /><i className="fallback-monitor" /><i className="fallback-lamp" />
        </div>
        {showFilm && !reduceMotion ? (
          <video className="studio-film" src={heroFilm} muted autoPlay playsInline loop onError={() => { setFilmFailed(true); setShowFilm(false); }} />
        ) : (
          <Suspense fallback={null}><StudioScene view={view} lampOn={lampOn} playing={playing} onSelect={select} /></Suspense>
        )}
        <button type="button" className="studio-lamp" onClick={() => { setShowFilm(false); setLampOn(!lampOn); }} aria-pressed={lampOn} aria-label={labels.deskLamp} title={labels.toggleDeskLamp}><LampDesk size={18} /></button>
      </div>
      <div className="studio-controls" aria-label={labels.studioControls}>
        <div className="studio-objects">
          {objects.map(({ id, label, icon: Icon }) => <button type="button" key={id} onClick={() => select(id)}><Icon size={16} />{label}</button>)}
        </div>
        <div className="studio-actions">
          {heroFilm && !filmFailed && !reduceMotion && <button type="button" onClick={() => { reset(); setShowFilm(!showFilm); }} aria-pressed={showFilm}>{labels.studioFilm}</button>}
          {!reduceMotion && <button type="button" aria-label={playing ? labels.pauseCameraMotion : labels.resumeCameraMotion} title={playing ? labels.pauseCameraMotion : labels.resumeCameraMotion} onClick={() => { setShowFilm(false); setPlaying(!playing); }}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>}
          <button type="button" aria-label={labels.resetStudioCamera} title={labels.resetStudioCamera} onClick={() => { setShowFilm(false); reset(); }}><RotateCcw size={16} /></button>
        </div>
      </div>
      <DeskDialog active={active} onClose={reset} />
    </div>
  );
}
