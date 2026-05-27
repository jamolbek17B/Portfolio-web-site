"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { contactCopy, siteConfig, telegramChannelPath } from "@/data/portfolio";

export function Contact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(
      `Portfolio contact from ${name.trim() || "Website visitor"}`
    );
    const body = encodeURIComponent(
      `Hello Jamolbek,\n\n${message.trim() || "I would like to get in touch."}\n\nBest regards,\n${
        name.trim() || "Website visitor"
      }`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }, [name, message]);

  return (
    <section id="contact" className="section-padding relative">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-violet-950/20 to-transparent" />

      <div className="section-container relative">
        <SectionHeading
          label="Contact"
          title="Let's connect"
          description="Send me an email directly from here, or connect through social media."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <SocialLinks variant="grid" />

            <div className="flex flex-wrap gap-4">
              <Button href={`mailto:${siteConfig.email}`} variant="primary">
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </Button>
              <Button href={`https://t.me/${telegramChannelPath}`} variant="secondary">
                Open Telegram Channel
              </Button>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={(e) => e.preventDefault()}
            className="glass-strong space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <p className="text-sm text-muted">{contactCopy.formNote}</p>
            <div>
              <label htmlFor="name" className="mb-2 block text-sm text-muted">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm text-muted">
                Message
              </label>
              <textarea
                id="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-foreground placeholder:text-muted/60 outline-none transition-colors focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
            <motion.a
              href={mailtoHref}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 py-3.5 text-sm font-medium text-white shadow-lg shadow-cyan-500/25 transition-shadow hover:shadow-cyan-500/40"
            >
              Send via Email
              <Mail className="h-4 w-4" />
            </motion.a>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
