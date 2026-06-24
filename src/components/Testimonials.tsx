import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

const AVATAR_COLORS = [
  "from-primary to-cyan-400",
  "from-secondary to-purple-500",
  "from-emerald-400 to-teal-500",
  "from-orange-400 to-rose-500",
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || isHovered) return;
    const id = setInterval(() => emblaApi.scrollNext(), 4500);
    return () => clearInterval(id);
  }, [emblaApi, isHovered]);

  return (
    <section id="testimonials" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-secondary/8 rounded-full blur-[110px]" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-primary/8 rounded-full blur-[110px]" />
      </div>

      <div className="container mx-auto px-5 md:px-8 max-w-5xl relative z-10">
        <SectionHeading
          index="08"
          title="Testimonials"
          subtitle="Kind words from clients and collaborators."
        />

        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Carousel */}
          <div className="overflow-hidden rounded-3xl" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {TESTIMONIALS.map((t, i) => (
                <div key={t.id} className="flex-[0_0_100%] min-w-0 px-1 sm:px-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="glass-card p-7 sm:p-10 md:p-12 rounded-3xl relative overflow-hidden"
                  >
                    {/* Decorative quote mark */}
                    <div className="absolute top-5 left-6 text-primary/10 select-none" aria-hidden="true">
                      <Quote className="w-14 h-14 sm:w-16 sm:h-16 fill-current" />
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-6 ml-1">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 relative z-10 italic">
                      "{t.quote}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br ${AVATAR_COLORS[i % AVATAR_COLORS.length]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0 shadow-lg`}>
                        {t.avatar}
                      </div>
                      <div>
                        <div className="font-bold text-foreground text-sm sm:text-base">{t.name}</div>
                        <div className="text-xs sm:text-sm text-primary/80 font-mono">{t.role}</div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-5 mt-8">
            <motion.button
              onClick={scrollPrev}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 glass-card rounded-full hover:text-primary hover:border-primary/40 transition-all"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Dot indicators */}
            <div className="flex gap-2 items-center">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === selected
                      ? "w-6 h-2 bg-primary shadow-[0_0_10px_2px_hsl(var(--primary)/0.4)]"
                      : "w-2 h-2 bg-muted-foreground/30 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>

            <motion.button
              onClick={scrollNext}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2.5 glass-card rounded-full hover:text-primary hover:border-primary/40 transition-all"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
