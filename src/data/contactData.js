import { PROFILE } from "./profileData";

export const ContactLabels = {
  openingMail: "Opening mail app...",
  contactHeading: "HAVE A PROJECT?",
  letS: "Let's ",
  talk: "talk.",
  contactIntro: "Open to Full-Stack (MERN), C# / .NET, and Python AI engineering roles. Reach out directly or drop a quick note below.",
  copied: "Copied",
  copy: "Copy",
  whatsApp: " WhatsApp",
  gitHub: " GitHub",
  linkedIn: " LinkedIn",
  yourName: "Your name",
  yourEmail: "Your email",
  tellMeAboutYourRoleOrProject: "Tell me about your role or project...",
  sendMessage: "Send Message",
  timeZone: "INDIA · IST",
  clickToFlip: " Click to flip",
  focusAreas: "MERN · .NET · AI",
  directDetails: "DIRECT DETAILS",
  flipBack: " Flip back",
  email: "Email:",
  phone: "Phone:",
  gitHubAlt: "GitHub:",
  githubCom: " github.com/",
  base: "Base:",
  availableForFullTimeFreelance: "Available for Full-Time & Freelance",
  year: "2026"
};

export function emailDraft({ name, email, message }) {
  const subject = encodeURIComponent(`Portfolio inquiry from ${name || "Visitor"}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
}
