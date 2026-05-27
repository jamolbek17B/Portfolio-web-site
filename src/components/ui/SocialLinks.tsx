"use client";

import { motion } from "framer-motion";
import {
  Github,
  Instagram,
  Facebook,
  Send,
  Radio,
  ArrowUpRight,
  Linkedin,
} from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const iconMap = {
  telegram: Send,
  "telegram-channel": Radio,
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
  facebook: Facebook,
} as const;

interface SocialLinksProps {
  variant?: "row" | "grid";
  className?: string;
}

export function SocialLinks({ variant = "row", className }: SocialLinksProps) {
  return (
    <div
      className={cn(
        variant === "grid"
          ? "grid gap-3 sm:grid-cols-2"
          : "flex flex-wrap gap-3",
        className
      )}
    >
      {socialLinks.map((link, i) => {
        const Icon = iconMap[link.id];
        return (
          <motion.a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "glass group flex items-center gap-3 rounded-2xl border border-white/10 p-4 transition-all hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10",
              variant === "row" && "min-w-[140px] flex-1 sm:flex-none"
            )}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/25">
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs text-muted">{link.label}</span>
              {link.id === "telegram-channel" ? (
                <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-cyan-300">
                  Join now
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              ) : (
                <span className="block truncate text-sm font-medium text-foreground group-hover:text-cyan-300">
                  {link.handle}
                </span>
              )}
            </span>
          </motion.a>
        );
      })}
    </div>
  );
}
