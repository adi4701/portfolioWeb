"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function Projects() {
  return (
    <section className="py-24" id="projects">
      {/* Section heading */}
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-display font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
          WORK
        </h2>
        <div className="flex-1 section-divider" />
      </div>

      <motion.div
        className="flex flex-col space-y-px"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {projects.map((proj, idx) => (
          <motion.div
            key={proj.name}
            className="group relative flex items-center justify-between px-4 py-6 hover:bg-surface transition-all duration-300 border-b border-border border-l-2 border-l-transparent hover:border-l-accent hover:shadow-[-4px_0_12px_rgba(232,197,71,0.2)]"
            variants={itemVariants}
          >
            {/* Left number */}
            <div className="text-sm font-mono text-muted" style={{ fontFamily: "var(--font-mono)" }}>
              {String(idx + 1).padStart(2, "0")}
            </div>
            {/* Center content */}
            <div className="flex-1 mx-6">
              <h3 className="text-2xl font-display font-bold text-text" style={{ fontFamily: "var(--font-display)" }}>
                {proj.name}
              </h3>
              <p className="mt-1 text-sm text-muted font-mono" style={{ fontFamily: "var(--font-mono)" }}>
                {proj.description}
              </p>
            </div>
            {/* Right tags & arrow */}
            <div className="flex items-center space-x-2 text-accent">
              <span className="text-sm font-mono" style={{ fontFamily: "var(--font-mono)" }}>
                {proj.tag}
              </span>
              <ArrowUpRight suppressHydrationWarning className="w-5 h-5 transition-transform duration-200 transform group-hover:translate-x-1 group-hover:translate-y-1" />
            </div>
            {/* Whole row link */}
            <Link href="#" className="absolute inset-0" aria-label={proj.name} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
