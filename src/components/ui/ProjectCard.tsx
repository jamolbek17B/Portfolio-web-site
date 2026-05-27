"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import type { projects } from "@/data/portfolio";

type Project = (typeof projects)[number];

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div
        className={cn(
          "absolute -inset-px rounded-2xl bg-gradient-to-br opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100",
          project.id === "dsat" && "from-violet-500/40 to-fuchsia-500/20",
          project.id === "vocablearn" && "from-cyan-500/40 to-blue-500/20",
          project.id === "resume" && "from-emerald-500/40 to-teal-500/20"
        )}
      />

      <div
        className={cn(
          "glass-strong relative flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-500 group-hover:border-white/20",
          project.glow,
          "group-hover:shadow-2xl"
        )}
      >
        <div
          className={cn(
            "relative h-48 bg-gradient-to-br sm:h-52",
            project.gradient
          )}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-5xl font-bold text-white/10 transition-transform duration-500 group-hover:scale-110">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-transparent to-transparent" />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <motion.a
              href={project.link}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/15"
            >
              View Project
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
            <motion.a
              href={project.github}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center rounded-full border border-white/10 p-2.5 text-muted transition-colors hover:border-white/20 hover:text-foreground"
              aria-label={`${project.title} on GitHub`}
            >
              <Github className="h-4 w-4" />
            </motion.a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
