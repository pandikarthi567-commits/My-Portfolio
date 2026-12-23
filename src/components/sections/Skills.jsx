import { SkillsLabels as labels, skillCategories, skills as entries, skillGroups, LEVEL_PCT } from "../../data/skillsData";
import { flipLabel } from "../../data/interfaceData";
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
import { useTheme } from "../../context/ThemeContext";
import FlipCard from "../cards/FlipCard";


const icons = { FaReact, FaJs, SiTailwindcss, FaHtml5, FaCss3Alt, SiBootstrap, Database, FaNodeJs, SiExpress, SiMongodb, SiMysql, SiPostgresql, Server, SiPostman, Terminal, FaPython, FaJava, FaPhp, Code2, FaGithub };
const skills = entries.map(item => {
  const Icon = icons[item.icon] ?? Code2;
  return { ...item, icon: <Icon className={item.color} size={28} /> };
});

export function PracticalSkills({ SkillCard }) {
  return (
    <div className="skill-overview">
      {skillGroups.map(([name, items]) => items.length > 0 && (
        <div className="resume-group" key={name}>
          <h4>{name}</h4>
          <div className="flip-skills">
            {items.map(item => <SkillCard key={item.name} item={item} />)}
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
  const points = skill.points?.length ? skill.points : [labels.proficiency(skill.level), skill.tag];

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
      ariaLabel={flipLabel(skill.name)}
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
            <span>{labels.skillsHeading}</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${
            isDark ? "text-white" : "text-slate-900"
          }`}>{labels.skills}<span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">{labels.techStack}</span>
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
