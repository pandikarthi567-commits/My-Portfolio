import { SKILL_DETAILS } from "../data/portfolioDetails";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaJava,
  FaPython,
  FaPhp,
} from "react-icons/fa";
import {
  SiMongodb,
  SiMysql,
  SiBootstrap,
  SiTailwindcss,
  SiExpress,
  SiPostman,
  SiPostgresql,
} from "react-icons/si";
import {
  Database,
  Code2,
  Server,
  Terminal,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import FlipCard from "./FlipCard";


const skillCategories = [
  {
    id: "all",
    name: "All Skills",
  },
  {
    id: "frontend",
    name: "Frontend",
  },
  {
    id: "backend",
    name: "Backend & DB",
  },
  {
    id: "languages",
    name: "Languages",
  },
  {
    id: "tools",
    name: "Tools & Analytics",
  },
];

// Add practical skills here. Optional points are shown on the back.
const skills = [
  // Frontend
  { name: "React.js", category: "frontend", icon: <FaReact className="text-[#61DAFB]" size={28} />, level: "Advanced", tag: "Library" },
  { name: "JavaScript", category: "frontend", icon: <FaJs className="text-[#F7DF1E]" size={28} />, level: "Advanced", tag: "Language" },
  { name: "Tailwind CSS", category: "frontend", icon: <SiTailwindcss className="text-[#06B6D4]" size={28} />, level: "Advanced", tag: "CSS Framework" },
  { name: "HTML5", category: "frontend", icon: <FaHtml5 className="text-[#E34F26]" size={28} />, level: "Expert", tag: "Markup" },
  { name: "CSS3", category: "frontend", icon: <FaCss3Alt className="text-[#1572B6]" size={28} />, level: "Expert", tag: "Styling" },
  { name: "Bootstrap", category: "frontend", icon: <SiBootstrap className="text-[#7952B3]" size={28} />, level: "Proficient", tag: "UI Framework" },
  
  // Backend & DB
  { name: "Oracle Database", category: "backend", icon: <Database className="text-[#F80000]" size={28} />, level: "Advanced", tag: "SQL / RDBMS" },
  { name: "SQL (Joins & SPs)", category: "backend", icon: <Database className="text-[#00758F]" size={28} />, level: "Advanced", tag: "Stored Procedures" },
  { name: "Node.js", category: "backend", icon: <FaNodeJs className="text-[#339933]" size={28} />, level: "Advanced", tag: "Runtime" },
  { name: "Express.js", category: "backend", icon: <SiExpress size={28} />, level: "Advanced", tag: "Framework" },
  { name: "MongoDB", category: "backend", icon: <SiMongodb className="text-[#47A248]" size={28} />, level: "Advanced", tag: "NoSQL DB" },
  { name: "MySQL", category: "backend", icon: <SiMysql className="text-[#4479A1]" size={28} />, level: "Proficient", tag: "RDBMS" },
  { name: "PostgreSQL", category: "backend", icon: <SiPostgresql className="text-[#336791]" size={28} />, level: "Proficient", tag: "RDBMS" },
  { name: "RESTful APIs", category: "backend", icon: <Server className="text-cyan-500" size={28} />, level: "Advanced", tag: "Architecture" },
  { name: "Postman & Thunder APIs", category: "backend", icon: <SiPostman className="text-[#FF6C37]" size={28} />, level: "Advanced", tag: "Testing" },

  // Languages
  { name: "C# & .NET", category: "languages", icon: <Terminal className="text-purple-500" size={28} />, level: "Advanced", tag: "Windows & .NET" },
  { name: "Python", category: "languages", icon: <FaPython className="text-[#3776AB]" size={28} />, level: "Advanced", tag: "Language" },
  { name: "Java", category: "languages", icon: <FaJava className="text-[#ED8B00]" size={28} />, level: "Proficient", tag: "Language" },
  { name: "PHP", category: "languages", icon: <FaPhp className="text-[#777BB4]" size={28} />, level: "Intermediate", tag: "Web Scripting" },

  // Tools & Analytics
  { name: "Visual Studio", category: "tools", icon: <Code2 className="text-[#5C2D91]" size={28} />, level: "Advanced", tag: "IDE" },
  { name: "GitHub", category: "tools", icon: <FaGithub size={28} />, level: "Advanced", tag: "Version Control" },
  { name: "VS Code", category: "tools", icon: <Code2 className="text-[#007ACC]" size={28} />, level: "Expert", tag: "Editor" },
  { name: "Apache Tomcat", category: "tools", icon: <Server className="text-yellow-500" size={28} />, level: "Intermediate", tag: "Server" },
  { name: "XAMPP", category: "tools", icon: <Server className="text-orange-500" size={28} />, level: "Proficient", tag: "Local Server" },
];

const LEVEL_PCT = { Expert: 95, Advanced: 80, Proficient: 65, Intermediate: 50 };

// Back-of-card details. Edit these so they are 100% true for you - interviewers WILL ask.
const SKILL_POINTS = {
  "React.js": ["Hooks, routing, reusable components", "Job Portal & this portfolio", "Firebase / REST integration"],
  "JavaScript": ["ES6+, async/await, fetch", "Used in every web project"],
  "Tailwind CSS": ["Responsive, dark/light themes", "This portfolio uses Tailwind v4"],
  "HTML5": ["Semantic, accessible markup"],
  "CSS3": ["Flexbox, Grid, animations"],
  "Oracle Database": ["Daily work at NavaNala", "Queries, joins, reports"],
  "SQL (Joins & SPs)": ["Stored procedures", "Joins feeding RDLC reports"],
  "Node.js": ["REST backend for Job Portal"],
  "Express.js": ["Routing, middleware, JWT auth"],
  "MongoDB": ["Job Portal data (Atlas)"],
  "RESTful APIs": ["Design, testing, JWT-secured"],
  "Postman & Thunder APIs": ["API testing & debugging"],
  "C# & .NET": ["WinForms desktop apps", "Telerik grids, RDLC reports"],
  "Python": ["ML app with Scikit-Learn", "Pandas, NumPy, NLP matching"],
  "GitHub": ["Version control, repos, README"],
  "Visual Studio": ["Main IDE for C# / .NET work"],
};

export function PracticalSkills({ SkillCard }) {
  const groups = new Map(SKILL_DETAILS.map(group => [group.name, new Map()]));
  const key = name => name.trim().toLowerCase();
  const records = new Map(skills.map(item => [key(item.name), item]));

  for (const group of SKILL_DETAILS) {
    for (const item of group.items) {
      if (!records.has(key(item.name))) groups.get(group.name).set(key(item.name), item);
    }
  }
  for (const [id, skill] of records) {
    const group = skillCategories.find(entry => entry.id === skill.category)?.name
      ?? skill.category ?? "Other";
    if (!groups.has(group)) groups.set(group, new Map());
    groups.get(group).set(id, { ...skill, points: skill.points ?? SKILL_POINTS[skill.name] ?? [] });
  }

  return (
    <div className="skill-overview">
      {[...groups].map(([name, items]) => items.size > 0 && (
        <div className="resume-group" key={name}>
          <h4>{name}</h4>
          <div className="flip-skills">
            {[...items.values()].map(item => <SkillCard key={item.name} item={item} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillIcon({ name }) {
  return skills.find(skill => skill.name === name)?.icon ?? <Code2 size={28} />;
}

function SkillFlipCard({ skill, isDark }) {
  const pct = LEVEL_PCT[skill.level] ?? 60;
  const points = SKILL_POINTS[skill.name] ?? [`${skill.level} proficiency`, skill.tag];

  return (
    <FlipCard
      width={160}
      height={170}
      radius={16}
      tiltMax={8}
      hoverScale={1.05}
      background={isDark ? "#0b1324" : "#ffffff"}
      color={isDark ? "#f1f5f9" : "#0f172a"}
      shadowOpacity={isDark ? 0.4 : 0.12}
      ariaLabel={`${skill.name} - flip for details`}
      front={
        <div className={`h-full w-full p-4 rounded-2xl border flex flex-col items-center justify-center text-center gap-2.5 ${
          isDark ? "border-slate-800" : "border-slate-200"
        }`}>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${
            isDark ? "bg-slate-950 border-slate-800/80" : "bg-slate-50 border-slate-200"
          }`}>
            {skill.icon}
          </div>
          <h4 className={`text-xs sm:text-sm font-bold ${isDark ? "text-white" : "text-slate-800"}`}>
            {skill.name}
          </h4>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
            isDark
              ? "text-cyan-400/90 bg-cyan-950/60 border-cyan-500/20"
              : "text-cyan-700 bg-cyan-50 border-cyan-200 font-medium"
          }`}>
            {skill.tag}
          </span>
        </div>
      }
      back={
        <div className={`h-full w-full p-4 rounded-2xl border flex flex-col gap-2.5 ${
          isDark ? "border-cyan-500/30 bg-gradient-to-b from-cyan-500/10 to-transparent" : "border-cyan-300 bg-cyan-50/60"
        }`}>
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-bold text-cyan-500 truncate">{skill.name}</h4>
            <span className={`text-[10px] font-mono ${isDark ? "text-slate-400" : "text-slate-500"}`}>{skill.level}</span>
          </div>
          <div className={`h-1.5 rounded-full ${isDark ? "bg-slate-800" : "bg-slate-200"}`}>
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-indigo-500" style={{ width: `${pct}%` }} />
          </div>
          <ul className={`space-y-1.5 text-[11px] leading-snug ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            {points.map((p) => (
              <li key={p} className="flex gap-1.5">
                <CheckCircle2 size={11} className="text-cyan-500 shrink-0 mt-0.5" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}

function Skills() {
  const { isDark } = useTheme();
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills = activeTab === "all" 
    ? skills 
    : skills.filter((s) => s.category === activeTab);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono mb-3 ${
            isDark
              ? "bg-cyan-950/60 border-cyan-500/30 text-cyan-300"
              : "bg-cyan-50 border-cyan-200 text-cyan-700 font-semibold"
          }`}>
            <Cpu size={12} />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>
            Skills & <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-indigo-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Category Tabs Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/40"
                  : isDark
                  ? "bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-300 shadow-sm"
              }`}
            >
              {cat.name}
            </motion.button>
          ))}
        </div>

        {/* Skills Cards Grid (flip cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 justify-items-center">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
            >
              <SkillFlipCard skill={skill} isDark={isDark} />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
