export const PROFILE = {
  portrait: "/profile.jpg",
  history: "I earned a B.Sc in Computer Science at V.H.N.S.N College. At NavaNala Technologies, I develop Windows applications with C#, .NET, and Oracle SQL. During my internship at DCE Technology, I built MERN applications and integrated Python NLP for recruitment automation.",
  name: "Karthik P",
  shortName: "Karthik",
  signature: "Karthik P.",
  role: "Full-Stack & Software Developer",
  tagline: "I build full-stack web apps, .NET systems & AI-powered tools.",
  summary:
    "Software & Full-Stack Developer specializing in C#, .NET, Oracle/SQL databases, and the MERN stack. I design clean APIs, data-driven desktop & web applications, and Python ML pipelines.",
  location: "Virudhunagar, Tamil Nadu, India",
  availability: "Open to work · India",
  email: "pandikarthi567@gmail.com",
  phone: "+91 9600509567",
  whatsapp: "https://wa.me/919600509567",
  github: "https://github.com/pandikarthi567-commits",
  linkedin: "https://www.linkedin.com/in/karthik-p-55986a385/",
  githubHandle: "pandikarthi567-commits",
  linkedinHandle: "karthik-p-55986a385",
  coreStack: ["React.js", "Node.js", "C# / .NET", "Python", "Oracle SQL", "MongoDB"],
};

export const initials = PROFILE.name.split(" ").map(part => part[0]).join("");

export const climberName = PROFILE.name.split(" ").reverse().join(".").toUpperCase();
