"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  MapPin,
  ChevronDown,
  Mail,
  Copy,
  Check,
  FileText,
  Linkedin,
  Github,
  ExternalLink,
} from "lucide-react";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API isn't available
    }
  };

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

        {/* Action Menu Wrapper */}
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative flex flex-wrap items-center gap-3 z-30"
        >
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-7 py-3.5 rounded-full font-medium bg-foreground text-background hover:bg-zinc-800 transition-colors"
          >
            Get In Touch
            <ChevronDown
              size={16}
              className={`transition-transform duration-200 ${
                menuOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
                className="absolute left-0 top-full mt-2.5 w-64 rounded-2xl border border-border bg-white p-2 shadow-lg"
              >
                {/* Email */}
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <Mail size={16} className="text-accent shrink-0" />
                  <span>Send an Email</span>
                </a>

                {/* Copy Email */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <span className="flex items-center gap-3">
                    {copied ? (
                      <Check size={16} className="text-emerald-600 shrink-0" />
                    ) : (
                      <Copy size={16} className="text-muted shrink-0" />
                    )}
                    <span>{copied ? "Email Copied!" : "Copy Email"}</span>
                  </span>
                </button>

                <div className="my-1.5 h-px bg-border" />

                {/* Resume */}
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <FileText size={16} className="text-muted shrink-0" />
                    <span>View My Resume</span>
                  </span>
                  <ExternalLink size={13} className="text-muted" />
                </a>

                <div className="my-1.5 h-px bg-border" />

                {/* Socials */}
                <a
                  href="https://www.linkedin.com/in/mann-naik-2636873b8"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin size={16} className="text-muted shrink-0" />
                    <span>LinkedIn</span>
                  </span>
                  <ExternalLink size={13} className="text-muted" />
                </a>

                <a
                  href="https://github.com/mann-naik"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <Github size={16} className="text-muted shrink-0" />
                    <span>GitHub</span>
                  </span>
                  <ExternalLink size={13} className="text-muted" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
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