"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Layers, Sparkles } from "lucide-react";

const skillCategories = [
  {
    id: "web",
    title: "Web Development",
    icon: Code2,
    spanClass: "md:col-span-7",
    accentBorder: "hover:border-blue-500/40",
    glowClass: "from-blue-500/5 via-transparent to-transparent",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    skills: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"],
  },
  {
    id: "core",
    title: "Core & Logic",
    icon: Cpu,
    spanClass: "md:col-span-5",
    accentBorder: "hover:border-emerald-500/40",
    glowClass: "from-emerald-500/5 via-transparent to-transparent",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    skills: ["Python", "C Programming", "Data Structures", "Algorithms"],
  },
  {
    id: "arch",
    title: "Architecture",
    icon: Layers,
    spanClass: "md:col-span-6",
    accentBorder: "hover:border-violet-500/40",
    glowClass: "from-violet-500/5 via-transparent to-transparent",
    badgeClass: "bg-violet-50 text-violet-700 border-violet-200",
    skills: ["Git & GitHub", "Vercel Deployments", "System Design"],
  },
  {
    id: "cloud",
    title: "Cloud & Community",
    icon: Sparkles,
    spanClass: "md:col-span-6",
    accentBorder: "hover:border-amber-500/40",
    glowClass: "from-amber-500/5 via-transparent to-transparent",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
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
              className={`group relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-5 sm:p-6 md:p-7 transition-all duration-300 hover:bg-white hover:shadow-sm ${category.spanClass} ${category.accentBorder}`}
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.glowClass} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10 flex flex-col h-full justify-between gap-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white text-foreground shadow-2xs">
                      <Icon size={19} />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                      {category.title}
                    </h3>
                  </div>

                  <span className="text-xs font-medium text-muted tabular-nums">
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