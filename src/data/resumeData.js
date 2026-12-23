import { PROFILE } from "./profileData";

export { default as resume } from "../assets/KARTHIK RESUME.pdf";

export const resumeFile = PROFILE.name.replaceAll(" ", "_") + "_Resume.pdf";

export const ResumeModalLabels = {
  downloadPDF: " Download PDF",
  openTab: " Open Tab",
  closeResumeViewer: "Close resume viewer",
  resumeTitle: PROFILE.name + " Resume"
};
