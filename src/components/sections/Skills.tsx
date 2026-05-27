"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";

export function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-12"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-cyan-400 sm:text-4xl md:text-5xl">
            Skills & Technologies
          </h2>
        </motion.div>

        <div className="flex flex-wrap gap-4 sm:gap-5">
          {skills.map((skill, i) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 32px -8px rgba(6, 182, 212, 0.5)",
              }}
              className="inline-flex min-w-[118px] justify-center rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-cyan-500/25 sm:min-w-[150px] sm:px-9 sm:py-4 sm:text-lg"
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
