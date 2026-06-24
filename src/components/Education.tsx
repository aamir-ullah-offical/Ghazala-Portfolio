import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { EDUCATION } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

export function Education() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading index="06" title="Education" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="neon-card p-8 md:p-10 rounded-3xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-bl-full transition-transform group-hover:scale-110" />
            <GraduationCap className="absolute top-6 right-6 w-12 h-12 text-primary/30" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-mono mb-6">
                {EDUCATION.year}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
                {EDUCATION.degree}
              </h3>
              <h4 className="text-lg text-muted-foreground mb-8">{EDUCATION.institution}</h4>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Key Coursework
                  </h5>
                  <ul className="space-y-2">
                    {EDUCATION.coursework.map((item) => (
                      <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3">
                  <h5 className="font-semibold text-foreground flex items-center gap-2">
                    <Award className="w-5 h-5 text-secondary" />
                    Highlights
                  </h5>
                  <ul className="space-y-2">
                    {EDUCATION.highlights.map((item) => (
                      <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
