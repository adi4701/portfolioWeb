"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  return (
    <section className="py-24" id="skills">
      {/* Section heading */}
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-4xl font-display font-extrabold" style={{ fontFamily: "var(--font-display)" }}>
          STACK
        </h2>
        <div className="flex-1 section-divider" />
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Left column – skill groups */}
        <motion.div className="space-y-6" variants={itemVariants}>
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="text-xs uppercase text-accent font-mono" style={{ fontFamily: "var(--font-mono)" }}>
                {group.category}
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-surface border border-border text-text font-mono text-[13px] px-3 py-1"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Right column – note */}
        <motion.div className="flex flex-col justify-center" variants={itemVariants}>
          <p className="text-2xl font-display italic" style={{ fontFamily: "var(--font-display)" }}>
            Currently building toward AWS SAA-C03 certification + Docker proficiency.
          </p>
          <p className="mt-2 text-sm text-muted font-mono" style={{ fontFamily: "var(--font-mono)" }}>
            Open to backend‑heavy and full‑stack roles.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
