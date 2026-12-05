"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Layers, Sparkles } from "lucide-react";

const skillCategories = [
  {
    id: "web",
    title: "Web Development",
    icon: Code2,
    spanClass: "md:col-span-7",
    accentBorder: "hover:border-indigo-500/40",
    glowClass: "from-indigo-500/10 via-transparent to-transparent",
    badgeClass: "bg-indigo-500/10 text-indigo-200 border-indigo-500/20",
    skills: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    id: "core",
    title: "Core & Logic",
    icon: Cpu,
    spanClass: "md:col-span-5",
    accentBorder: "hover:border-emerald-500/40",
    glowClass: "from-emerald-500/10 via-transparent to-transparent",
    badgeClass: "bg-emerald-500/10 text-emerald-200 border-emerald-500/20",
    skills: ["Python", "C Programming", "Data Structures", "Algorithms"],
  },
  {
    id: "arch",
    title: "Architecture",
    icon: Layers,
    spanClass: "md:col-span-6",
    accentBorder: "hover:border-purple-500/40",
    glowClass: "from-purple-500/10 via-transparent to-transparent",
    badgeClass: "bg-purple-500/10 text-purple-200 border-purple-500/20",
    skills: ["Git & GitHub", "Vercel Deployments", "System Design"],
  },
  {
    id: "cloud",
    title: "Cloud & Community",
    icon: Sparkles,
    spanClass: "md:col-span-6",
    accentBorder: "hover:border-orange-500/40",
    glowClass: "from-orange-500/10 via-transparent to-transparent",
    badgeClass: "bg-orange-500/10 text-orange-200 border-orange-500/20",
    skills: ["Google Gemini Student Ambassador"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="w-full py-16 md:py-24 flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
        className="mb-10 md:mb-12"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3">
          Skills & Stack
        </h2>
        <p className="text-muted text-base md:text-lg max-w-xl">
          Tools, languages, and workflows I use to build and ship software.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5 w-full">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/60 p-5 sm:p-6 md:p-7 backdrop-blur-md transition-colors duration-300 ${category.spanClass} ${category.accentBorder}`}
            >
              {/* Subtle top-left hover glow */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.glowClass} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10 flex flex-col h-full justify-between gap-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/90">
                      <Icon size={19} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <span className="text-xs font-medium text-white/40 tabular-nums">
                    {String(category.skills.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-transform duration-200 group-hover:translate-y-[-1px] ${category.badgeClass}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}