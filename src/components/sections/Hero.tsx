"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  return (
    <section id="hero" className="relative flex items-center justify-start min-h-screen">
      <motion.div
        className="max-w-5xl mx-auto px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Label */}
        <motion.p
          className="text-xs uppercase tracking-widest text-accent font-mono"
          variants={itemVariants}
        >
          Full-Stack &amp; Backend Engineer
        </motion.p>
        {/* Name */}
        <motion.h1
          className="mt-2 text-[clamp(60px,10vw,100px)] font-bold font-display leading-none"
          style={{
            fontFamily: "var(--font-display)",
          }}
          variants={itemVariants}
        >
          Aditya Raj
        </motion.h1>
        {/* Tagline */}
        <motion.p
          className="mt-4 text-base text-muted font-mono"
          variants={itemVariants}
        >
          I build things for the web — APIs, apps, and AI-powered tools.
        </motion.p>
        {/* Buttons */}
        <motion.div className="mt-6 flex space-x-4" variants={itemVariants}>
          <Link 
            href="#projects" 
            scroll={true}
            className="px-6 py-3 bg-accent text-bg font-mono rounded-none transition-colors hover:bg-accent-dim"
          >
            View Projects
          </Link>
          <a
            href="https://github.com/adi4701"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-accent text-accent font-mono rounded-none transition-colors hover:bg-accent hover:text-bg"
          >
            GitHub
          </a>
        </motion.div>
        {/* Ticker */}
        <motion.div
          className="mt-12 overflow-hidden whitespace-nowrap text-muted font-mono text-sm"
          variants={itemVariants}
        >
          <div className="inline-block animate-ticker">
            Next.js · TypeScript · Node.js · MongoDB · Firebase · Docker · Claude API · Gemini · Socket.io · 
            Next.js · TypeScript · Node.js · MongoDB · Firebase · Docker · Claude API · Gemini · Socket.io · 
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
