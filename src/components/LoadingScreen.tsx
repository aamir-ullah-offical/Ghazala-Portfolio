import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let p = 0;
    const tick = setInterval(() => {
      p += Math.random() * 14 + 8;
      if (p >= 100) {
        setProgress(100);
        clearInterval(tick);
        setTimeout(() => setVisible(false), 500);
      } else {
        setProgress(p);
      }
    }, 90);
    return () => clearInterval(tick);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden"
        >
          {/* Radial ambient glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-secondary/8 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative flex flex-col items-center gap-8">
            {/* Logo ring */}
            <div className="relative w-28 h-28">
              {/* Outer spinning ring */}
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-t-primary border-r-primary/40 border-b-transparent border-l-transparent"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
              />
              {/* Counter-spinning secondary ring */}
              <motion.div
                className="absolute inset-3 rounded-full border border-secondary/30 border-b-secondary/60 border-l-secondary/60"
                animate={{ rotate: -360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              />
              {/* Center initials */}
              <motion.div
                className="absolute inset-6 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm flex items-center justify-center border border-white/10"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.5, ease: "backOut" }}
              >
                <span className="text-lg font-bold font-mono bg-clip-text text-transparent bg-gradient-to-br from-primary to-secondary select-none">
                  GR
                </span>
              </motion.div>
              {/* Pulsing glow */}
              <div className="absolute inset-0 rounded-full bg-primary/10 blur-xl animate-pulse" />
            </div>

            {/* Name + tagline */}
            <motion.div
              className="text-center space-y-1.5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              <h1 className="text-2xl font-bold tracking-tight">
                Ghazala<span className="text-primary">.</span>
              </h1>
              <p className="text-[11px] font-mono tracking-[0.25em] text-muted-foreground uppercase">
                Mern Stack Developer
              </p>
            </motion.div>

            {/* Progress bar */}
            <motion.div
              className="flex flex-col items-center gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="w-52 h-[2px] bg-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-primary"
                  style={{ width: `${Math.min(Math.round(progress), 100)}%` }}
                  transition={{ duration: 0.08, ease: "linear" }}
                />
              </div>
              <span className="text-[10px] font-mono text-muted-foreground/60 tabular-nums">
                {Math.min(Math.round(progress), 100)}%
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
