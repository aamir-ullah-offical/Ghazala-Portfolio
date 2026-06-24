import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, Code2, Database, Layers, Download, ArrowRight } from "lucide-react";
import { PERSONAL, STATS } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";
import avatarImg from "../assets/avatar.png";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(current);
    }, 40);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>;
}

const HIGHLIGHTS = [
  { icon: Terminal, title: "Frontend",     desc: "React, Tailwind, CSS3",       color: "text-primary",     bg: "bg-primary/10",     border: "border-primary/20" },
  { icon: Code2,    title: "Backend",      desc: "Node.js, Express, REST APIs",  color: "text-secondary",   bg: "bg-secondary/10",   border: "border-secondary/20" },
  { icon: Database, title: "Database",     desc: "MongoDB, Mongoose",            color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  { icon: Layers,   title: "Architecture", desc: "MERN, MVC, RESTful",           color: "text-orange-400",  bg: "bg-orange-400/10",  border: "border-orange-400/20" },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/7 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/6 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        <SectionHeading index="01" title="About Me" subtitle="A bit about who I am and what I bring to the table." />

        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-start">

          {/* ── Left column — avatar + stats (always centered) ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar */}
            <div className="relative w-52 h-52 sm:w-60 sm:h-60">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 blur-2xl" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_50px_-8px_hsl(var(--primary)/0.55)]">
                <img src={avatarImg} alt={PERSONAL.name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </div>
              {/* Corner accent */}
              <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-xl bg-gradient-to-tl from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/30">
                <span className="text-white text-xs font-bold font-mono">MERN</span>
              </div>
            </div>

            {/* Stat grid */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.82 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="glass-card rounded-2xl p-5 text-center hover:border-primary/40 transition-all group cursor-default"
                >
                  <div className="text-3xl font-bold text-primary font-mono group-hover:scale-110 transition-transform inline-block">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-muted-foreground mt-1.5 leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right column — bio + highlights ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-8"
          >
            <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>
                I am{" "}
                <strong className="text-foreground font-semibold">{PERSONAL.name}</strong>, a BS
                Computer Science Graduate and passionate{" "}
                <span className="text-primary font-semibold">MERN Stack Developer</span>. I specialize
                in building modern, responsive, and scalable web applications.
              </p>
              <p>
                I enjoy solving real-world problems through technology and continuously learning new
                tools and frameworks. My approach combines clean architecture with intuitive user
                experiences that users love.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {HIGHLIGHTS.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className={`glass-card p-5 rounded-2xl flex items-start gap-4 border hover:shadow-lg transition-all cursor-default ${item.border}`}
                  >
                    <div className={`p-2.5 ${item.bg} ${item.color} rounded-xl flex-shrink-0 border ${item.border}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 hover:-translate-y-0.5 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40"
              >
                Hire Me <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass-card border-primary/30 hover:border-primary/60 text-sm font-semibold hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4" /> Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
