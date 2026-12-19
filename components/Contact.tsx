"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import {
  Mail,
  Copy,
  Check,
  FileText,
  Download,
  Github,
  Linkedin,
  Instagram,
  Send,
  ArrowUpRight,
} from "lucide-react";

type TabType = "actions" | "message";

const socialLinks = [
  {
    name: "X",
    href: "https://x.com/Mann_Naik",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/naikk_mann/",
    icon: <Instagram size={16} />,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mann-naik-2636873b8",
    icon: <Linkedin size={16} />,
  },
  {
    name: "GitHub",
    href: "https://github.com/mann-naik",
    icon: <Github size={16} />,
  },
];

export default function Contact() {
  const [activeTab, setActiveTab] = useState<TabType>("actions");
  const [copied, setCopied] = useState(false);

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API isn't available
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || "a visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${portfolioData.personal.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="w-full py-10 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Editorial Info + Social Icons */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-10">
          <div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-4">
              Let&apos;s talk.
            </h2>
            <p className="text-base sm:text-lg text-muted leading-relaxed max-w-md">
              Have a project, freelance idea, or collaboration in mind? Grab my
              resume, reach out directly, or drop a quick note.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="text-sm text-muted">
              <span className="block text-xs uppercase tracking-wider mb-1 text-zinc-400">
                Direct Email
              </span>
              <a
                href={`mailto:${portfolioData.personal.email}`}
                className="font-medium text-foreground hover:text-accent transition-colors"
              >
                {portfolioData.personal.email}
              </a>
            </div>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-foreground hover:border-foreground hover:bg-surface transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: High-Contrast Dark Tabbed Card */}
        <div className="lg:col-span-7 rounded-3xl bg-[#09090B] p-6 sm:p-8 md:p-10 text-white border border-zinc-800 flex flex-col justify-between">
          {/* Segmented Tabs */}
          <div className="flex items-center gap-1 p-1 rounded-full bg-zinc-900 border border-zinc-800 w-full sm:w-max mb-8">
            <button
              type="button"
              onClick={() => setActiveTab("actions")}
              className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === "actions"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Quick Links
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("message")}
              className={`flex-1 sm:flex-initial px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                activeTab === "message"
                  ? "bg-white text-zinc-950"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              Send a Note
            </button>
          </div>

          {/* Animated Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "actions" ? (
              <motion.div
                key="actions"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex flex-col gap-3"
              >
                {/* Resume Row */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 hover:border-zinc-700 transition-colors">
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-white">
                      <FileText size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-medium text-white truncate">
                        View My Resume
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        Open PDF in a new tab
                      </p>
                    </div>
                  </a>

                  <a
                    href="/resume.pdf"
                    download="Mann_Naik_Resume.pdf"
                    title="Download Resume"
                    aria-label="Download Resume"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-white hover:text-zinc-950 hover:border-white transition-colors"
                  >
                    <Download size={15} />
                  </a>
                </div>

                {/* Send Email Row */}
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-white">
                      <Mail size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-medium text-white truncate">
                        Send an Email
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        Opens your default mail app
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="text-zinc-500 group-hover:text-white transition-colors shrink-0"
                  />
                </a>

                {/* Copy Email Row */}
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group w-full flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 hover:border-zinc-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-zinc-800 text-white">
                      {copied ? (
                        <Check size={18} className="text-emerald-400" />
                      ) : (
                        <Copy size={18} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-medium text-white truncate">
                        {copied ? "Email Copied!" : "Copy Email Address"}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        {portfolioData.personal.email}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-zinc-400 group-hover:text-white transition-colors shrink-0">
                    {copied ? "Done" : "Copy"}
                  </span>
                </button>

                {/* Oracle AI Agent Row */}
                <a
                  href="https://oraclebymann.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/70 p-4 hover:border-zinc-700 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-blue-400 border border-[#2563EB]/30 font-semibold text-xs">
                      AI
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-medium text-white truncate">
                        Try Oracle Agent
                      </p>
                      <p className="text-xs text-zinc-400 truncate">
                        oraclebymann.vercel.app
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="text-zinc-500 group-hover:text-white transition-colors shrink-0"
                  />
                </a>
              </motion.div>
            ) : (
              <motion.form
                key="message"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="flex flex-col gap-4"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Your Project or Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your project or question..."
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold tracking-wide text-zinc-950 hover:bg-zinc-200 transition-colors"
                >
                  <Send size={15} />
                  <span>SUBMIT</span>
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}