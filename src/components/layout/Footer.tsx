"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Instagram, Facebook, Send, Radio, Linkedin } from "lucide-react";
import {
  navLinks,
  siteConfig,
  socialLinks,
  telegramChannelPath,
} from "@/data/portfolio";

const footerIcons = {
  telegram: Send,
  "telegram-channel": Radio,
  linkedin: Linkedin,
  instagram: Instagram,
  github: Github,
  facebook: Facebook,
} as const;

export function Footer() {
  return (
    <footer className="section-padding border-t border-white/5 pb-8">
      <div className="section-container">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-gradient">
              {siteConfig.name} Baltabayev
            </p>
            <p className="mt-2 max-w-xs text-sm text-muted">
              {siteConfig.grade} student · {siteConfig.project} · Web developer
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map(({ id, href, label }) => {
                const Icon = footerIcons[id];
                return (
                  <motion.a
                    key={id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:text-cyan-400"
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                Navigate
              </p>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">
                Telegram
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="block text-sm text-muted transition-colors hover:text-foreground"
              >
                {siteConfig.email}
              </a>
              <a
                href={`https://t.me/${telegramChannelPath}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-muted transition-colors hover:text-foreground"
              >
                Join Telegram Channel
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-muted" suppressHydrationWarning>
            © {new Date().getFullYear()} {siteConfig.fullName}
          </p>
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="glass flex items-center gap-2 rounded-full px-4 py-2 text-xs text-muted transition-colors hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
