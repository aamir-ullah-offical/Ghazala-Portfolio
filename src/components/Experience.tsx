import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-secondary/7 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute left-0 bottom-1/3 w-72 h-72 bg-primary/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 max-w-4xl relative z-10">
        <SectionHeading index="05" title="Experience" subtitle="My professional journey so far." />

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/25 to-transparent" />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className={`relative flex flex-col md:flex-row gap-6 md:gap-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-[18px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_12px_3px_hsl(var(--primary)/0.5)] z-10 border-2 border-background mt-1.5" />

                {/* Date column */}
                <div className={`hidden md:flex w-1/2 items-start pt-1 ${
                  index % 2 === 0 ? "justify-end pr-10" : "justify-start pl-10"
                }`}>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/60 px-3 py-1.5 rounded-full border border-border">
                    <Calendar className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                    <span className="font-mono text-xs">{exp.period}</span>
                  </div>
                </div>

                {/* Card column */}
                <div className={`pl-14 md:pl-0 md:w-1/2 ${
                  index % 2 === 0 ? "md:pl-10" : "md:pr-10"
                }`}>
                  {/* Mobile date */}
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 md:hidden">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span className="font-mono">{exp.period}</span>
                  </div>

                  <div className="neon-card rounded-2xl p-6 group transition-all">
                    {/* Role + company */}
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-1.5 mt-1">
                          <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          <span className="text-sm text-primary font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="p-2 rounded-xl bg-primary/10 text-primary flex-shrink-0">
                        <Briefcase className="w-4 h-4" />
                      </div>
                    </div>

                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono text-primary bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/15"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
