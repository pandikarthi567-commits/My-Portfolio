import { PROFILE } from "./profileData";

export const ENGINEER_CODE_SNIPPET = `const karthik = {
  name: "Karthik P",
  role: "Software & Full-Stack Developer",
  stack: ["React", "Node.js", "C# / .NET", "Python", "SQL", "MongoDB"],
  currently: "Software Developer @ NavaNala Technologies",
  education: "B.Sc Computer Science (2023–2026)",
  approach: "Ship fast, write clean SQL, automate the boring stuff.",
};`;

export const codeFile = PROFILE.shortName.toLowerCase() + ".js";

export const deskObjects = [
  { id: "code", label: "Monitor", title: "Code monitor", icon: "Monitor" },
  { id: "skills", label: "Notebook", title: "Skills notebook", icon: "BookOpen" },
  { id: "resume", label: "Résumé", title: PROFILE.name + " · Résumé", icon: "FileText" },
];

export const monitorOutput = [
  "> node " + codeFile,
  PROFILE.name + " — " + PROFILE.role,
  "✓ Stack: " + PROFILE.coreStack.join(", "),
  "✓ Status: " + PROFILE.availability + " (" + PROFILE.email + ")",
];

export const StudioPreviewLabels = {
  closeDeskPreview: "Close desk preview",
  resumeTitle: PROFILE.name + " résumé PDF",
  openResumePdf: "Open résumé PDF",
  deskLamp: "Desk lamp",
  toggleDeskLamp: "Toggle desk lamp",
  studioControls: "Studio controls",
  studioFilm: "Studio film",
  pauseCameraMotion: "Pause camera motion",
  resumeCameraMotion: "Resume camera motion",
  resetStudioCamera: "Reset studio camera"
};

export const CodeMonitorModalLabels = {
  keepSQLCleanShipDaily: "Keep SQL clean & ship daily! ☕",
  stackBadge: "C# + MERN + Python ML 🚀",
  portfolio: " — ~/portfolio",
  copied: "Copied",
  copy: "Copy",
  run: " Run",
  closeMonitor: "Close monitor",
  output: "OUTPUT"
};
