import { useEffect, useRef, useState, memo } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight, Download, ChevronDown,
  Github, Linkedin, Twitter, Mail,
  FolderOpen, Clock, Layers, Heart,
} from "lucide-react";
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiTailwindcss, SiJavascript,
} from "react-icons/si";
import { ROLES, PERSONAL, STATS } from "../data/portfolioData";
import avatarImg from "../assets/avatar.png";

// ─── Sparkle data ──────────────────────────────────────────────────────────
// Pure CSS animation — no Framer Motion per-sparkle RAF loops
const SPARKLE_DATA = [
  { id: 0, x: 7,  y: 18, fs: 11, dur: "4.5s", delay: "0s",   c: "hsl(var(--primary) / 0.55)"   },
  { id: 1, x: 16, y: 74, fs:  7, dur: "5.2s", delay: "0.7s", c: "hsl(var(--secondary) / 0.50)" },
  { id: 2, x: 31, y: 33, fs: 14, dur: "6.0s", delay: "1.4s", c: "hsl(var(--primary) / 0.45)"   },
  { id: 3, x: 50, y: 83, fs:  8, dur: "4.8s", delay: "0.3s", c: "hsl(var(--secondary) / 0.55)" },
  { id: 4, x: 66, y: 22, fs: 12, dur: "5.6s", delay: "1.1s", c: "hsl(var(--primary) / 0.48)"   },
  { id: 5, x: 81, y: 63, fs:  7, dur: "4.4s", delay: "0.6s", c: "hsl(var(--secondary) / 0.45)" },
  { id: 6, x: 91, y: 11, fs: 10, dur: "5.9s", delay: "1.9s", c: "hsl(var(--primary) / 0.40)"   },
  { id: 7, x: 73, y: 88, fs: 13, dur: "6.3s", delay: "0.9s", c: "hsl(var(--secondary) / 0.50)" },
  { id: 8, x: 43, y: 13, fs:  9, dur: "5.1s", delay: "2.1s", c: "hsl(var(--primary) / 0.45)"   },
  { id: 9, x: 23, y: 51, fs:  8, dur: "4.7s", delay: "1.6s", c: "hsl(var(--secondary) / 0.40)" },
];

// Pure CSS sparkles — 10 × 0 JS RAF loops instead of 10 × Framer Motion timelines
const SparkleLayer = memo(function SparkleLayer() {
  if (useReducedMotion()) return null;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {SPARKLE_DATA.map((s) => (
        <span
          key={s.id}
          className="absolute select-none leading-none"
          style={{
            left: `${s.x}%`, top: `${s.y}%`,
            fontSize: s.fs, color: s.c,
            animation: `sparkle ${s.dur} ${s.delay} infinite ease-in-out`,
            willChange: "transform, opacity",
          }}
        >✦</span>
      ))}
    </div>
  );
});

// ─── Role cycler — isolated so its 3-second state change doesn't re-render Hero
const RoleCycler = memo(function RoleCycler() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % ROLES.length), 3000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="h-9 sm:h-10 mb-5 flex items-center justify-center lg:justify-start overflow-hidden w-full">
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="text-sm sm:text-base md:text-lg font-semibold text-muted-foreground"
        >
          <span className="text-primary font-mono">{"< "}</span>
          {ROLES[idx]}
          <span className="text-primary font-mono">{" />"}</span>
        </motion.p>
      </AnimatePresence>
    </div>
  );
});

// ─── Animated stat counter ─────────────────────────────────────────────────
const STAT_ICONS = [FolderOpen, Clock, Layers, Heart] as const;

const StatCard = memo(function StatCard({
  value, suffix, label, icon: Icon, delay = 0,
}: { value: number; suffix: string; label: string; icon: React.ElementType; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (reduced) { setCount(value); return; }
    const tid = setTimeout(() => {
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min((now - start) / 1100, 1);
        setCount(Math.round((1 - (1 - p) * (1 - p)) * value));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(tid);
  }, [isInView, value, delay, reduced]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: delay / 1000 + 0.1 }}
      className="flex flex-col items-center justify-center text-center py-5 px-3 rounded-2xl glass-card border border-primary/10 hover:border-primary/35 transition-colors group"
    >
      <div className="mb-2 p-2 rounded-full bg-primary/10 group-hover:bg-primary/18 transition-all">
        <Icon className="w-4 h-4 text-primary/70" />
      </div>
      <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-gradient">
        {count}{suffix}
      </span>
      <span className="text-[10px] sm:text-xs text-muted-foreground/65 mt-1 font-mono leading-snug">{label}</span>
    </motion.div>
  );
});

// ─── Floating skill pills ──────────────────────────────────────────────────
const SKILL_PILLS = [
  { icon: SiReact,     name: "React",   color: "#61DAFB" },
  { icon: SiNodedotjs, name: "Node.js", color: "#4EAA25" },
  { icon: SiMongodb,   name: "MongoDB", color: "#47A248" },
  { icon: SiExpress,   name: "Express", color: "#bbb"    },
];

const TECH_STACK = [
  { icon: SiReact,       name: "React",    color: "#61DAFB" },
  { icon: SiNodedotjs,   name: "Node.js",  color: "#4EAA25" },
  { icon: SiMongodb,     name: "MongoDB",  color: "#47A248" },
  { icon: SiExpress,     name: "Express",  color: "#bbb"    },
  { icon: SiTailwindcss, name: "Tailwind", color: "#06B6D4" },
  { icon: SiJavascript,  name: "JS",       color: "#F7DF1E" },
];

// ─── Middle expertise column — fills desktop gap with meaningful content ──────
const EXPERTISE = [
  {
    icon: SiReact, name: "React.js", label: "Expert",
    desc: "SPA · Next.js", color: "#61DAFB",
    badge: "border-primary/30 bg-primary/8 text-primary",
  },
  {
    icon: SiNodedotjs, name: "Node.js", label: "Advanced",
    desc: "REST · Express", color: "#4EAA25",
    badge: "border-emerald-400/30 bg-emerald-400/8 text-emerald-400",
  },
  {
    icon: SiMongodb, name: "MongoDB", label: "Advanced",
    desc: "Data Modeling", color: "#47A248",
    badge: "border-secondary/30 bg-secondary/8 text-secondary",
  },
];

const ExpertiseColumn = memo(function ExpertiseColumn() {
  return (
    <motion.div
      className="hidden xl:flex flex-col items-center flex-shrink-0 w-[178px]"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.82, duration: 0.55 }}
    >
      {/* label */}
      <p className="text-[9px] font-mono tracking-[0.28em] uppercase text-muted-foreground/35 mb-3 self-start">
        Core Stack
      </p>

      {EXPERTISE.map((e, i) => {
        const Icon = e.icon;
        return (
          <div key={e.name} className="w-full flex flex-col items-center">
            {/* Float wrapper (CSS) + hover (Framer) on inner card */}
            <div
              className="w-full"
              style={{ animation: `float-sm ${3.2 + i * 0.55}s ${i * 0.85}s ease-in-out infinite` }}
            >
              <motion.div
                className="w-full glass-card rounded-2xl p-3.5 border border-white/7 hover:border-primary/28 transition-colors cursor-default"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.95 + i * 0.16, duration: 0.38 }}
                whileHover={{ scale: 1.04, x: 3 }}
              >
                <div className="flex items-center gap-2.5 mb-2.5">
                  <div className="p-1.5 rounded-lg bg-white/5 flex-shrink-0">
                    <Icon className="w-4 h-4" style={{ color: e.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-foreground/88 leading-tight">{e.name}</div>
                    <div className="text-[9px] text-muted-foreground/55 font-mono mt-0.5 truncate">{e.desc}</div>
                  </div>
                </div>
                <span className={`inline-block text-[9px] font-mono font-semibold px-2 py-[3px] rounded-full border ${e.badge}`}>
                  {e.label}
                </span>
              </motion.div>
            </div>

            {/* Connector between cards */}
            {i < EXPERTISE.length - 1 && (
              <div className="flex flex-col items-center py-0.5">
                <div className="w-px h-4" style={{ background: "linear-gradient(to bottom, hsl(var(--primary)/0.22), hsl(var(--secondary)/0.18))" }} />
                <div
                  className="w-2 h-2 rounded-full bg-primary/45"
                  style={{ boxShadow: "0 0 8px 2px hsl(var(--primary)/0.38)" }}
                />
                <div className="w-px h-4" style={{ background: "linear-gradient(to bottom, hsl(var(--secondary)/0.18), transparent)" }} />
              </div>
            )}
          </div>
        );
      })}
    </motion.div>
  );
});

// ─── Hero ──────────────────────────────────────────────────────────────────
export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] flex flex-col items-center justify-center pt-10 pb-10 overflow-hidden"
    >
      {/* Aurora blobs — pure CSS, no JS */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden>
        <div className="absolute -top-28 -right-28 w-[550px] h-[550px] rounded-full blur-[160px]"
          style={{ background: "radial-gradient(circle, hsl(var(--secondary) / 0.20) 0%, transparent 70%)" }} />
        <div className="absolute -bottom-28 -left-28 w-[580px] h-[580px] rounded-full blur-[170px]"
          style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.18) 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, hsl(var(--primary) / 0.10) 0%, transparent 70%)" }} />
      </div>

      {/* Dot grid */}
      <div className="absolute inset-0 z-0 opacity-[0.018] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }} />

      <SparkleLayer />

      {/* ─── Content ─────────────────────────────────────────────────────── */}
      <div className="container mx-auto px-5 md:px-8 max-w-7xl relative z-10 w-full">

        {/*
          Mobile:  flex-col-reverse  → avatar TOP, text BELOW
          Desktop: flex-row          → text LEFT, avatar RIGHT
        */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-8 sm:gap-10 lg:gap-12 xl:gap-8">

          {/* ══════════ TEXT COLUMN ══════════ */}
          <div className="flex-1 min-w-0 max-w-xl lg:max-w-[530px] xl:flex-none xl:w-[490px]
                          text-center lg:text-left flex flex-col items-center lg:items-start">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }} className="mb-5"
            >
              <span className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-[0.28em] uppercase px-4 py-1.5 rounded-full border border-primary/30 bg-primary/8 text-primary/90">
                ✦ MERN Stack Developer ✦
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              className="text-base sm:text-lg font-medium text-muted-foreground mb-1.5"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 }}
            >
              Hi there! 👋
            </motion.p>

            {/* Name — secondary → primary shimmer */}
            <motion.h1
              className="font-extrabold tracking-tight leading-[1.04] mb-0"
              style={{ fontSize: "clamp(2.3rem, 7vw, 4.75rem)" }}
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
            >
              <span style={{
                background: "linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--primary)), hsl(var(--secondary) / 0.8))",
                backgroundSize: "300% auto",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                animation: "shimmer 5s linear infinite",
              }}>
                {PERSONAL.name}
              </span>
            </motion.h1>

            {/* Name underline accent */}
            <motion.div
              className="h-[3px] w-24 sm:w-32 rounded-full mt-2 mb-4"
              style={{ background: "linear-gradient(90deg, hsl(var(--secondary)), hsl(var(--primary)), transparent)" }}
              initial={{ scaleX: 0, opacity: 0, originX: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.38 }}
            />

            {/* Role cycling — isolated component, won't re-render parent */}
            <RoleCycler />

            {/* Bio */}
            <motion.p
              className="text-sm sm:text-base text-muted-foreground max-w-[440px] mb-7 leading-relaxed"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22 }}
            >
              Transforming ideas into elegant, high-performance web experiences. I build
              with care and ship with precision — full-stack{" "}
              <span className="font-semibold text-primary">MERN</span> through and through.
            </motion.p>

            {/* Social icons */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-2.5 mb-5"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.28 }}
            >
              {([
                { href: PERSONAL.github,           Icon: Github,   label: "GitHub"  },
                { href: PERSONAL.linkedin,          Icon: Linkedin, label: "LinkedIn"},
                { href: PERSONAL.twitter,           Icon: Twitter,  label: "Twitter" },
                { href: `mailto:${PERSONAL.email}`, Icon: Mail,     label: "Email"   },
              ] as const).map(({ href, Icon, label }) => (
                <motion.a
                  key={label} href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer" aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }} whileTap={{ scale: 0.95 }}
                  className="p-2.5 glass-card rounded-xl text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6"
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.34 }}
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 h-11 sm:h-12 px-6 sm:px-8 rounded-xl font-semibold text-sm text-white transition-shadow duration-200"
                style={{
                  background: "linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--primary)))",
                  boxShadow: "0 8px 28px -6px hsl(var(--primary) / 0.40)",
                }}
              >
                View My Work <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href={PERSONAL.resumeUrl} download
                whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 h-11 sm:h-12 px-6 sm:px-8 rounded-xl font-semibold text-sm glass-card border-primary/20 hover:border-primary/45 hover:text-primary transition-all duration-200"
              >
                <Download className="w-4 h-4" /> Download CV
              </motion.a>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="text-[10px] font-mono text-muted-foreground/40 mr-0.5">Stack:</span>
              {TECH_STACK.map((t, i) => {
                const Icon = t.icon;
                return (
                  <motion.span
                    key={t.name} title={t.name}
                    className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-muted/35 border border-white/6 hover:border-primary/30 cursor-default transition-colors duration-200 text-[10px] sm:text-[11px] font-mono text-muted-foreground hover:text-foreground"
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.54 + i * 0.055, duration: 0.25 }}
                    whileHover={{ y: -2.5, scale: 1.08 }}
                  >
                    <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" style={{ color: t.color }} />
                    {t.name}
                  </motion.span>
                );
              })}
            </motion.div>
          </div>

          {/* ══════════ MIDDLE EXPERTISE COLUMN ══════════ */}
          <ExpertiseColumn />

          {/* ══════════ AVATAR COLUMN ══════════
              No margin on the column itself — only the photo ring
              gets mt-8 lg:mt-14 so the image shifts down without
              pulling the whole section out of alignment.
          ══════════ */}
          <motion.div
            className="flex-shrink-0 flex flex-col items-center gap-4 lg:gap-5 xl:-mr-4"
            initial={{ opacity: 0, scale: 0.72, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Avatar ring — gets the requested margin-top */}
            <div className="relative mt-8 lg:mt-14
                            w-52 h-52 sm:w-60 sm:h-60 md:w-72 md:h-72
                            lg:w-[300px] lg:h-[300px] xl:w-[330px] xl:h-[330px]">

              {/* Conic glow halo */}
              <div
                className="absolute inset-[-18px] rounded-full blur-2xl opacity-[0.28] pointer-events-none"
                style={{ background: "conic-gradient(from 90deg, hsl(var(--secondary) / 0.85), hsl(var(--primary) / 0.85), hsl(var(--secondary) / 0.5), hsl(var(--secondary) / 0.85))" }}
              />

              {/* Outer dashed ring — CSS spin, zero JS */}
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-secondary/30"
                style={{ animation: "spin-cw 22s linear infinite", willChange: "transform" }}
              />

              {/* Inner ring — counter spin, CSS */}
              <div
                className="absolute inset-[14px] sm:inset-[16px] rounded-full border border-primary/25"
                style={{ animation: "spin-ccw 32s linear infinite", willChange: "transform" }}
              />

              {/* Soft inner glow */}
              <div className="absolute inset-2 rounded-full pointer-events-none"
                style={{ boxShadow: "0 0 55px -8px hsl(var(--primary) / 0.38)" }} />

              {/* Photo */}
              <div
                className="absolute inset-[34px] sm:inset-[38px] rounded-full overflow-hidden border shadow-2xl"
                style={{
                  borderColor: "hsl(var(--secondary) / 0.22)",
                  background: "linear-gradient(135deg, hsl(var(--secondary) / 0.18), hsl(var(--primary) / 0.15))",
                }}
              >
                <img
                  src={avatarImg}
                  alt={PERSONAL.name}
                  className="w-full h-full object-cover object-top"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>

              {/* Open to Work badge — CSS float-sm */}
              <div
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono whitespace-nowrap border shadow-xl"
                style={{
                  background: "hsl(var(--background) / 0.94)",
                  backdropFilter: "blur(14px)",
                  borderColor: "hsl(var(--secondary) / 0.28)",
                  animation: "float-sm 3.2s ease-in-out infinite",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_2px_rgba(52,211,153,0.7)]" />
                <span className="text-muted-foreground">Open to Work</span>
              </div>

              {/* 2+ Years badge — CSS float-sm, offset delay */}
              <div
                className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-mono whitespace-nowrap border shadow-xl text-primary"
                style={{
                  background: "hsl(var(--background) / 0.94)",
                  backdropFilter: "blur(14px)",
                  borderColor: "hsl(var(--primary) / 0.30)",
                  animation: "float-sm 3s 1.1s ease-in-out infinite",
                }}
              >
                ✦ 2+ Years Exp.
              </div>
            </div>

            {/* Skill pills row — desktop only, CSS float-sm each */}
            <div className="hidden lg:flex gap-2 xl:gap-2.5 flex-wrap justify-center max-w-[330px]">
              {SKILL_PILLS.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.name}
                    className="flex items-center gap-1.5 px-3 py-1.5 glass-card rounded-xl text-[11px] font-mono border border-white/8 hover:border-primary/30 transition-colors cursor-default"
                    style={{ animation: `float-sm ${2.2 + i * 0.3}s ${i * 0.5}s ease-in-out infinite` }}
                    whileHover={{ scale: 1.08 }}
                  >
                    <Icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: s.color }} />
                    <span className="text-muted-foreground">{s.name}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Code card — desktop only */}
            <motion.div
              className="hidden lg:block glass-card rounded-2xl px-4 py-3.5 w-[232px] xl:w-[250px] font-mono shadow-2xl select-none"
              style={{ borderColor: "hsl(var(--primary) / 0.20)" }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, rotate: -1.2 }}
              transition={{ delay: 1.0, duration: 0.5 }}
            >
              <div className="flex items-center gap-1.5 mb-3 pb-2.5 border-b border-white/6">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/55" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/55" />
                <span className="ml-1.5 text-[9px] text-muted-foreground/30 tracking-wider">developer.js</span>
              </div>
              <div className="text-[11px] leading-[1.85] text-muted-foreground/70">
                <div><span className="text-primary font-semibold">const</span>{" "}<span className="text-foreground/85">dev</span>{" = {"}</div>
                <div className="pl-4"><span className="text-secondary/90">name</span>:{" "}<span className="text-emerald-400/80">"Ghazala"</span>,</div>
                <div className="pl-4"><span className="text-secondary/90">stack</span>:{" "}<span className="text-emerald-400/80">"MERN"</span>,</div>
                <div className="pl-4"><span className="text-secondary/90">open</span>:{" "}<span className="text-primary/80">true</span>,</div>
                <div className="pl-4"><span className="text-secondary/90">coffee</span>:{" "}<span className="text-emerald-400/80">"☕ lots"</span></div>
                <div>{"}"}</div>
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-primary/50">
                <span className="text-[9px]">▶</span>
                {/* CSS blink — zero JS */}
                <span
                  className="inline-block w-1.5 h-[13px] rounded-sm bg-primary/50"
                  style={{ animation: "glow-pulse 1s ease-in-out infinite" }}
                />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.68 }}
        >
          {STATS.map((s, i) => (
            <StatCard
              key={s.label} value={s.value} suffix={s.suffix}
              label={s.label} icon={STAT_ICONS[i]} delay={i * 160}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground/38 hover:text-primary transition-colors"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
        aria-label="Scroll to About"
      >
        <span className="text-[9px] font-mono tracking-[0.26em] uppercase">Scroll</span>
        {/* CSS bounce instead of Framer Motion */}
        <ChevronDown className="w-4 h-4 animate-bounce" style={{ animationDuration: "1.5s" }} />
      </motion.a>
    </section>
  );
}
