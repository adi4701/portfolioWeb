"use client";

import { motion } from "framer-motion";
import { Cloud, Box, Briefcase } from "lucide-react";

const words = [
  { text: "Preparing" },
  { text: "for" },
  { text: "AWS SAA-C03", highlight: true },
  { text: "·" },
  { text: "Deepening" },
  { text: "Docker", highlight: true },
  { text: "+" },
  { text: "containerization" },
  { text: "·" },
  { text: "Targeting" },
  { text: "backend" },
  { text: "engineering" },
  { text: "roles" },
  { text: "at" },
  { text: "GCCs", highlight: true },
  { text: "and" },
  { text: "funded" },
  { text: "startups." },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.03,
    },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const cards = [
  { title: "AWS Cloud", icon: Cloud, desc: "SAA-C03 certification in progress" },
  { title: "Docker", icon: Box, desc: "Containerizing existing projects" },
  { title: "Open to Work", icon: Briefcase, desc: "Internships & entry-level SWE roles" },
];

export default function CurrentFocus() {
  return (
    <section className="py-24" id="focus">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Status Indicator */}
        <div className="flex items-center space-x-3 mb-8">
          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span 
            className="text-[11px] text-accent tracking-widest uppercase font-mono"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            CURRENTLY
          </span>
        </div>

        {/* Animated Statement */}
        <motion.h2 
          className="text-[clamp(22px,3vw,38px)] text-text leading-[1.3] font-bold flex flex-wrap gap-x-3 gap-y-2 mb-16"
          style={{ fontFamily: "var(--font-display)" }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {words.map((word, idx) => (
            <motion.span 
              key={idx} 
              variants={wordVariants}
              className={word.highlight ? "text-accent" : ""}
            >
              {word.text}
            </motion.span>
          ))}
        </motion.h2>

        {/* Focus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, idx) => (
            <div 
              key={idx}
              className="group bg-surface border border-border p-4 rounded-none transition-colors duration-200 hover:border-accent"
            >
              <div className="flex items-center space-x-3 mb-4 text-text group-hover:text-accent transition-colors duration-200">
                <card.icon suppressHydrationWarning size={20} />
                <h3 className="font-bold font-mono text-[14px]" style={{ fontFamily: "var(--font-mono)" }}>
                  {card.title}
                </h3>
              </div>
              <p className="text-[13px] text-muted font-mono leading-relaxed" style={{ fontFamily: "var(--font-mono)" }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
