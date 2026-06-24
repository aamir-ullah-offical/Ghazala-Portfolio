import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 220, damping: 28 });
  const y = useSpring(rawY, { stiffness: 220, damping: 28 });

  const rotateX = useTransform(y, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-9deg", "9deg"]);

  const glare = useTransform(
    [x, y] as const,
    ([lx, ly]) =>
      `radial-gradient(circle at ${((lx as number) + 0.5) * 100}% ${((ly as number) + 0.5) * 100}%, rgba(255,255,255,0.10) 0%, transparent 65%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { rawX.set(0); rawY.set(0); }}
      className={className}
    >
      {/* Glare overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: glare }}
      />
      {children}
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = PROJECTS.filter((p) => filter === "All" || p.category === filter);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <SectionHeading
          index="04"
          title="Featured Projects"
          subtitle="Real-world applications designed, built, and shipped."
        />

        {/* Filter tabs — centered */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-105"
                  : "border border-border text-muted-foreground hover:text-primary hover:border-primary/40 bg-background/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1200px" }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.88, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: -20 }}
                transition={{ duration: 0.35, ease: [0.34, 1.1, 0.64, 1] }}
              >
                <TiltCard className="group relative neon-card rounded-2xl overflow-hidden flex flex-col h-full cursor-default">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-115"
                      loading="lazy"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-background/75 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background/90 border border-white/15 text-sm font-medium hover:text-primary hover:border-primary/50 hover:scale-105 transition-all"
                      >
                        <Github className="w-4 h-4" /> Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/30"
                      >
                        <ExternalLink className="w-4 h-4" /> Live Demo
                      </a>
                    </div>

                    {/* Category chip */}
                    <div className="absolute top-3 left-3">
                      <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-sm text-primary border border-primary/25">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured ribbon */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1 relative z-10">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-200 leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 flex-1 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key features */}
                    <ul className="space-y-1.5 mb-5">
                      {project.features.slice(0, 3).map((f) => (
                        <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-white/6">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="font-mono text-[10px] px-2 py-0.5 bg-primary/8 text-primary/80 border-0"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <a
            href={PROJECTS[0]?.github ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
          >
            View all projects on GitHub
            <Github className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
