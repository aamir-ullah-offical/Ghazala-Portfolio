import { useState, type ElementType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact, SiTailwindcss, SiJavascript, SiHtml5, SiCss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiGit, SiGithub, SiPostman,
} from "react-icons/si";
import { Code2 } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";
import type React from "react";

const ICON_MAP: Record<string, ElementType> = {
  "React.js":           SiReact,
  "JavaScript (ES6+)":  SiJavascript,
  "Tailwind CSS":       SiTailwindcss,
  "HTML5":              SiHtml5,
  "CSS3":               SiCss,
  "Bootstrap":          SiBootstrap,
  "Node.js":            SiNodedotjs,
  "Express.js":         SiExpress,
  "MongoDB":            SiMongodb,
  "Git":                SiGit,
  "GitHub":             SiGithub,
  "VS Code":            Code2,
  "Postman":            SiPostman,
};

function getLevel(pct: number): "Expert" | "Advanced" | "Intermediate" | "Familiar" {
  if (pct >= 90) return "Expert";
  if (pct >= 80) return "Advanced";
  if (pct >= 65) return "Intermediate";
  return "Familiar";
}

const LEVEL_STYLES: Record<string, string> = {
  Expert:       "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Advanced:     "text-blue-400   bg-blue-400/10   border-blue-400/20",
  Intermediate: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  Familiar:     "text-muted-foreground bg-muted border-border",
};

const CATEGORY_ICONS: Record<string, string> = {
  "Frontend Development":   "🎨",
  "Backend Development":    "⚙️",
  "Database":               "🗄️",
  "Tools & Technologies":   "🛠️",
};

export function Skills() {
  const tabOptions = ["All", ...SKILL_CATEGORIES.map((c) => c.title)];
  const [active, setActive] = useState("All");

  const visibleCategories = active === "All"
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter((c) => c.title === active);

  return (
    <section id="skills" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute -bottom-20 right-0 w-96 h-96 bg-primary/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-0 w-72 h-72 bg-secondary/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <SectionHeading
          index="02"
          title="Technical Arsenal"
          subtitle="Technologies I work with day-to-day — from pixel to server."
        />

        {/* Category filter tabs — centered */}
        <div className="flex flex-wrap gap-2 mb-14 justify-center">
          {tabOptions.map((tab) => (
            <button
              key={tab}
              onClick={() => setActive(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === tab
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105"
                  : "bg-background/50 text-muted-foreground border border-border hover:text-primary hover:border-primary/40"
              }`}
            >
              {tab === "All" ? tab : (CATEGORY_ICONS[tab] + " " + tab.replace(" Development", "").replace(" & Technologies", ""))}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-14"
          >
            {visibleCategories.map((category, catIdx) => (
              <div key={category.title}>
                {/* Category label */}
                <div className="flex items-center gap-4 mb-8">
                  <span className="text-xl" aria-hidden="true">
                    {CATEGORY_ICONS[category.title]}
                  </span>
                  <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-[0.18em]">
                    {category.title}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
                </div>

                {/* Skill badge grid — centered */}
                <div className="flex flex-wrap gap-3 justify-center">
                  {category.skills.map((skill, sIdx) => {
                    const Icon = ICON_MAP[skill.name] ?? Code2;
                    const level = getLevel(skill.percentage);
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8, y: 12 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{ duration: 0.35, delay: catIdx * 0.06 + sIdx * 0.05 }}
                        whileHover={{ y: -5, scale: 1.06 }}
                        className="group relative flex items-center gap-3 pl-4 pr-5 py-3.5 rounded-2xl cursor-default select-none overflow-hidden"
                        style={{
                          background: "hsl(var(--background)/0.6)",
                          backdropFilter: "blur(12px)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          boxShadow: "0 2px 12px -2px rgba(0,0,0,0.25)",
                        }}
                      >
                        {/* Hover glow */}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                          style={{
                            background: `radial-gradient(ellipse at 20% 50%, ${skill.color}14 0%, transparent 70%)`,
                            boxShadow: `inset 0 0 0 1px ${skill.color}28`,
                          }}
                        />

                        {/* Icon */}
                        <Icon
                          className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110 relative z-10"
                          style={{ color: skill.color }}
                        />

                        {/* Name + level */}
                        <div className="relative z-10">
                          <div className="text-sm font-semibold text-foreground/90 leading-tight whitespace-nowrap">
                            {skill.name}
                          </div>
                          <span
                            className={`inline-block mt-0.5 text-[10px] font-mono px-1.5 py-0.5 rounded border ${LEVEL_STYLES[level]}`}
                          >
                            {level}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Summary stat strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 flex flex-wrap justify-center gap-4 sm:gap-6"
        >
          {[
            { value: "13+", label: "Technologies" },
            { value: "2+", label: "Years Experience" },
            { value: "100%", label: "MERN Coverage" },
            { value: "∞", label: "Curiosity" },
          ].map((s) => (
            <div key={s.label} className="text-center px-6 py-4 rounded-2xl bg-background/40 border border-white/6">
              <div className="text-2xl font-bold text-primary font-mono">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
