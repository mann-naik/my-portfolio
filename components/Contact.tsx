"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  ChevronDown,
  Copy,
  Check,
  FileText,
  Linkedin,
  Github,
  ExternalLink,
} from "lucide-react";

export default function Contact() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section id="contact" className="w-full py-10 md:py-14">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-2">
          Get In Touch
        </h2>
        <p className="text-muted text-base md:text-lg">
          Let&apos;s build something together.
        </p>
      </div>

      <div className="w-full rounded-3xl border border-border bg-surface px-6 py-8 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-xl">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-2.5">
            Have a project in mind?
          </h3>
          <p className="text-sm sm:text-base text-muted leading-relaxed">
            I am currently open for opportunities and collaborations. Whether you
            have a question or just want to say hi, I&apos;ll try my best to
            get back to you!
          </p>
        </div>

        <div ref={menuRef} className="relative shrink-0 z-40">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-foreground px-7 py-3.5 text-sm sm:text-base font-medium text-background hover:bg-zinc-800 transition-colors"
          >
            <Mail size={17} />
            <span>Say Hello</span>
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
                className="absolute right-0 top-full mt-2.5 w-64 rounded-2xl border border-border bg-white p-2 shadow-lg"
              >
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface transition-colors"
                >
                  <Mail size={16} className="text-accent shrink-0" />
                  <span>Send an Email</span>
                </a>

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
        </div>
      </div>
    </section>
  );
}