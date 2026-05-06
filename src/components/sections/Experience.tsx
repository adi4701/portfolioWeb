"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    year: "2024 – Present",
    role: "Tech Team Co-Leader",
    org: "Amity Data Science Club, Noida",
    desc: "Leading technical initiatives, organizing workshops, and building tools for the club's 200+ member community.",
  },
  {
    year: "2024",
    role: "Frontend Developer Intern",
    org: "CREtech",
    desc: "Built and shipped UI features in a production React codebase. Worked with design specs and API integrations.",
  },
  {
    year: "2022 – Present",
    role: "B.Tech CSE (Data Science)",
    org: "Amity University, Noida",
    desc: "Coursework in algorithms, compiler design, software engineering, cloud computing, and applied ML.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

export default function Experience() {
  return (
    <section className="py-24" id="experience">
      {/* Heading */}
      <div className="flex items-center gap-4 mb-16">
        <h2
          className="text-4xl font-extrabold text-text uppercase"
          style={{ fontFamily: "var(--font-display)" }}
        >
          EXPERIENCE
        </h2>
        <div className="flex-1 section-divider" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        {/* The drawing vertical line */}
        <motion.div
          className="absolute left-3 md:left-[120px] top-2 bottom-0 w-px bg-border -translate-x-1/2 origin-top"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="flex flex-col space-y-12"
        >
          {experiences.map((exp, idx) => (
            <motion.div key={idx} variants={itemVariants} className="relative flex flex-col md:flex-row md:items-start group">
              {/* Left Column: Year */}
              <div className="md:w-[120px] shrink-0 text-xs font-mono text-muted pt-1 pl-8 md:pl-0 md:pr-8 md:text-right">
                {exp.year}
              </div>

              {/* Square Dot */}
              <div className="absolute left-3 md:left-[120px] top-1.5 w-2 h-2 bg-accent -translate-x-1/2" />

              {/* Right Column: Content */}
              <div className="flex-1 pl-8 md:pl-8">
                <h3
                  className="text-[20px] font-bold text-text mb-1"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                >
                  {exp.role}
                </h3>
                <div
                  className="text-[14px] text-accent mb-3 font-mono"
                >
                  {exp.org}
                </div>
                <p
                  className="text-[13px] text-muted font-mono leading-relaxed max-w-xl"
                >
                  {exp.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
