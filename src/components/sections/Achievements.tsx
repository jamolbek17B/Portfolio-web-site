"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="section-container relative">
        <SectionHeading
          label="Achievements"
          title="Milestones & recognition"
          description="Academic milestones, certifications, and learning achievements."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-0 hidden h-full w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent md:block" />

          <div className="space-y-6">
            {achievements.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative flex gap-6 md:gap-8"
              >
                <div className="relative z-10 hidden shrink-0 md:flex">
                  <div className="glass flex h-10 w-10 items-center justify-center rounded-full border-violet-500/30">
                    <Award className="h-4 w-4 text-violet-400" />
                  </div>
                </div>

                <motion.div
                  whileHover={{ x: 4 }}
                  className="glass flex-1 rounded-2xl p-6 transition-all duration-300 hover:border-white/20 hover:shadow-lg hover:shadow-violet-500/5 sm:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-violet-500/20 px-3 py-1 font-mono text-xs text-violet-300">
                      {item.year}
                    </span>
                    <span className="text-sm text-muted">{item.org}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foreground sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
