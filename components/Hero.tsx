"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import { MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="w-full pt-24 pb-10 md:pt-32 md:pb-14">
      <div className="w-full max-w-3xl flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border w-max mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-medium text-muted uppercase tracking-wider">
            Hello, I&apos;m {portfolioData.personal.name}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground mb-6"
        >
          Building digital{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">
            experiences.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg md:text-xl text-muted max-w-2xl leading-relaxed mb-8"
        >
          {portfolioData.personal.shortBio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="inline-flex items-center justify-center whitespace-nowrap shrink-0 px-7 py-3.5 rounded-full font-medium bg-foreground text-background hover:bg-zinc-800 transition-colors"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 flex items-center gap-2 text-sm text-muted"
        >
          <MapPin size={16} className="shrink-0" />
          <span>Based in {portfolioData.personal.location}</span>
        </motion.div>
      </div>
    </section>
  );
}