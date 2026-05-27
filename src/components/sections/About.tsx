"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { aboutCopy, aboutStats, siteConfig } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="About"
          title="About Me"
          description="Who I am, what I am building, and where I am headed."
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <GlassCard className="lg:col-span-3" delay={0.1}>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {siteConfig.location}
              </span>
              <span className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-violet-400" />
                {siteConfig.grade} · {siteConfig.school}
              </span>
            </div>

            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              {aboutCopy.intro}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {aboutCopy.body}
            </p>
            <p className="mt-6 font-display text-lg font-medium text-foreground">
              — {siteConfig.name}
            </p>
          </GlassCard>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {aboutStats.map((stat, i) => (
              <GlassCard
                key={stat.label}
                delay={0.15 + i * 0.08}
                className="text-center sm:text-left"
              >
                <motion.p
                  className="font-display text-3xl font-bold text-gradient sm:text-4xl"
                  whileHover={{ scale: 1.02 }}
                >
                  {stat.value}
                </motion.p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
