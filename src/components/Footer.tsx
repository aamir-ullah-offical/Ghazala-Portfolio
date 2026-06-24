import { memo } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Heart, ArrowUpRight, Mail } from "lucide-react";
import { PERSONAL, NAV_LINKS } from "../data/portfolioData";

const SOCIALS = [
  { href: PERSONAL.github,   icon: Github,   label: "GitHub"   },
  { href: PERSONAL.linkedin, icon: Linkedin, label: "LinkedIn" },
  { href: PERSONAL.twitter,  icon: Twitter,  label: "Twitter"  },
  { href: `mailto:${PERSONAL.email}`, icon: Mail, label: "Email" },
];

export const Footer = memo(function Footer() {
  return (
    <footer className="relative border-t border-border/50 overflow-hidden">
      {/* Top gradient separator */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-primary/4 rounded-full blur-[60px] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-5 md:px-8 max-w-6xl pt-14 pb-8">

        {/* Top section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b border-border/40">

          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-4">
            <motion.a
              href="#"
              className="inline-block text-2xl font-extrabold tracking-tighter hover:text-primary transition-colors"
              whileHover={{ scale: 1.04 }}
            >
              {PERSONAL.name.split(" ")[0]}
              <span className="text-primary">.</span>
            </motion.a>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              MERN Stack Developer crafting scalable, beautiful web experiences. Open to freelance & full-time opportunities.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono text-primary/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_2px_rgba(52,211,153,0.6)]" />
              Available for work
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground/60">Navigation</h4>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                >
                  <span className="w-1 h-1 rounded-full bg-primary/40 group-hover:bg-primary transition-colors flex-shrink-0" />
                  {link.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground/60">Get In Touch</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="group flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{PERSONAL.email}</span>
              </a>
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="text-primary">📍</span>
                {PERSONAL.location}
              </p>
            </div>

            {/* Social icons */}
            <div className="flex gap-2 pt-1">
              {SOCIALS.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 glass-card rounded-xl text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-7">
          <p className="text-xs text-muted-foreground font-mono flex items-center gap-1.5">
            &copy; {new Date().getFullYear()} {PERSONAL.name}. Made with
            <Heart className="w-3 h-3 text-red-400 fill-red-400 inline flex-shrink-0" />
            using React &amp; Tailwind.
          </p>
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.05 }}
            className="text-xs text-muted-foreground/60 hover:text-primary transition-colors flex items-center gap-1 font-mono"
          >
            Back to top <ArrowUpRight className="w-3 h-3" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
});
