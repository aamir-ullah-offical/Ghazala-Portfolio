import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { CERTIFICATIONS } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

export function Certifications() {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading index="07" title="Certifications" />

          <div className="grid sm:grid-cols-2 gap-8">
            {CERTIFICATIONS.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group neon-card rounded-2xl overflow-hidden"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                    <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded-md flex-shrink-0">
                      {cert.date}
                    </span>
                  </div>
                  <a
                    href={cert.link}
                    className="inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >
                    View Credential <ExternalLink className="ml-1 w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
