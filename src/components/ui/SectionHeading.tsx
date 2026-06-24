import { memo } from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading = memo(function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="mb-16 text-center"
    >
      {/* Index chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08, duration: 0.4 }}
        className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.3em] uppercase text-primary/70 mb-5 px-3 py-1 rounded-full border border-primary/20 bg-primary/5"
      >
        <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
        {index}. section
      </motion.div>

      {/* Title */}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] mb-6">
        {title}
      </h2>

      {/* Decorative separator — line · dot · line */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent via-primary/30 to-primary/60 rounded-full" />
        <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_14px_4px_hsl(var(--primary)/0.45)] flex-shrink-0" />
        <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent via-primary/30 to-primary/60 rounded-full" />
      </div>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
});
