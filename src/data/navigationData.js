import { portfolioProjects } from "./projectsData";

export const stages = {
  "1": "01  /  Base camp",
  "2": "02  /  Foothills",
  "3": "03 / The approach",
  "4": "04 / High pass",
  "5": "05 / Snow line",
  "6": "06 / Ice field",
  "7": "07  /  Ridgeline",
  "8": "08 / Upper ridge",
  "9": "09  /  Summit"
};

export const navigation = [
  ["Home", "#top"], ["About", "#about"], ["Journey", "#journey"],
  ["Experience", "#employment"], ["Education", "#education"], ["Skills", "#skills"],
  ["Projects", "#work"], ["Certifications", "#certifications"], ["Contact", "#contact"],
];

const headings = [
  ["Home", "#top"],
  ["Personal & Professional Details", "#about"],
  ["Career Journey", "#journey"],
  ["Work Experience & Responsibilities", "#employment"],
  ["Education & Academic Scores", "#education"],
  ["Technical Skills & Proficiency", "#skills"],
  [`${portfolioProjects.length} Projects${portfolioProjects.some(item => item.id === "universal-chatbot") ? " — Universal Chatbot உட்பட" : ""}`, "#work"],
  ["Project Screenshots, Technologies & Features", "#project-details"],
  ["Resume Download & Contact Details", "#contact"],
];

export const sectionNames = Object.fromEntries(headings.map(([name, href]) => [href, name]));

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const NavbarLabels = {
  toggleTheme: "Toggle theme",
  toggleNavigationMenu: "Toggle navigation menu",
  resume: " Résumé"
};
