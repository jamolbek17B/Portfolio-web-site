"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import Image from "next/image";
import { heroSubtitle, siteConfig, skills } from "@/data/portfolio";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Button } from "@/components/ui/Button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 2.4 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden section-padding pt-36"
    >
      <AnimatedBackground />

      <div className="section-container relative z-10 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2"
        >
          <div className="text-center lg:text-left">
            <motion.div variants={item} className="mb-6 flex justify-center lg:justify-start">
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                {siteConfig.greeting}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl xl:text-8xl"
            >
              <span className="text-foreground">{siteConfig.name} </span>
              <span className="text-gradient">Baltabayev</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:mt-8 md:text-xl"
            >
              {heroSubtitle.before}
              <span className="text-foreground">{heroSubtitle.highlight}</span>
              {heroSubtitle.after}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start"
            >
              <Button href="#projects" variant="primary">
                View my work
              </Button>
              <Button href={`mailto:${siteConfig.email}`} variant="secondary">
                Send email
              </Button>
            </motion.div>
          </div>

          <motion.div variants={item} className="mx-auto w-full max-w-sm lg:max-w-md">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-3">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-violet-500/5 to-transparent" />
              <Image
                src={siteConfig.profileImage || `${siteConfig.social.github}.png`}
                alt={`${siteConfig.name} profile photo`}
                width={640}
                height={640}
                className="relative h-auto w-full rounded-2xl object-cover"
                unoptimized
                priority
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {skills.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-foreground"
          aria-label="Scroll to about"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="h-6 w-6" />
          </motion.div>
        </motion.a>
      </div>
    </section>
  );
}
