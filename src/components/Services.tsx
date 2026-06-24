import { memo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

export const Services = memo(function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/4 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary/6 rounded-full blur-[110px] pointer-events-none" />

      <div className="container mx-auto px-5 md:px-8 max-w-6xl relative z-10">
        <SectionHeading
          index="03"
          title="Services"
          subtitle="End-to-end development — from idea and architecture to pixel-perfect delivery."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="group relative neon-card rounded-2xl p-6 sm:p-7 cursor-default overflow-hidden flex flex-col"
            >
              {/* Gradient corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/18 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-bl-full" />

              {/* Header row: icon + number */}
              <div className="flex items-start justify-between mb-5">
                <div className="text-3xl sm:text-4xl select-none" aria-hidden="true">{service.icon}</div>
                <span className="text-xs font-mono text-primary/30 group-hover:text-primary/60 transition-colors font-bold tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg font-bold text-foreground mb-2.5 group-hover:text-primary transition-colors duration-200">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {service.description}
              </p>

              {/* Footer — explore arrow */}
              <div className="mt-5 pt-4 border-t border-white/6 flex items-center gap-1.5 text-xs font-mono text-muted-foreground group-hover:text-primary transition-colors duration-200">
                <span>Explore</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </div>

              {/* Bottom border accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500 rounded-b-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});
