import { motion } from "framer-motion";
import { GitCommit, GitPullRequest, GitMerge, Star } from "lucide-react";
import { GITHUB_STATS } from "../data/portfolioData";
import { SectionHeading } from "./ui/SectionHeading";

const ICONS = [GitCommit, GitMerge, GitPullRequest, Star];

export function GitHubStats() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading index="09" title="GitHub Activity" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
            {GITHUB_STATS.map((stat, idx) => {
              const Icon = ICONS[idx];
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4, scale: 1.03 }}
                  className="neon-card p-6 rounded-2xl flex flex-col items-center justify-center text-center group"
                >
                  <Icon className={`w-8 h-8 mb-4 ${stat.color} group-hover:scale-110 transition-transform`} />
                  <div className="text-3xl font-bold text-foreground mb-1 font-mono">{stat.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>

          <div className="glass-card p-6 md:p-8 rounded-3xl">
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Contribution Graph
            </h3>
            <div className="flex flex-col gap-2 overflow-x-auto pb-4">
              <div className="flex gap-1 min-w-max">
                {Array.from({ length: 52 }).map((_, colIndex) => (
                  <div key={colIndex} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, rowIndex) => {
                      const isActive = Math.random() > 0.6;
                      const intensity = Math.floor(Math.random() * 4);
                      let colorClass = "bg-muted";
                      if (isActive) {
                        if (intensity === 0) colorClass = "bg-primary/25";
                        else if (intensity === 1) colorClass = "bg-primary/45";
                        else if (intensity === 2) colorClass = "bg-primary/70";
                        else colorClass = "bg-primary";
                      }
                      return (
                        <div
                          key={`${colIndex}-${rowIndex}`}
                          className={`w-3 h-3 md:w-4 md:h-4 rounded-sm ${colorClass} hover:ring-1 hover:ring-primary/50 transition-all cursor-pointer`}
                          title={`Contributions: ${isActive ? intensity + 1 : 0}`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
                <span>Jan</span>
                <span>Dec</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
