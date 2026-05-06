"use client";

import { motion } from "framer-motion";
import Terminal from "@/components/ui/Terminal";

export default function About() {
  return (
    <section className="py-24 overflow-hidden" id="about">
      {/* Heading */}
      <div className="flex items-center gap-4 mb-16">
        <h2
          className="text-4xl font-extrabold text-text"
          style={{ fontFamily: "var(--font-display)" }}
        >
          ABOUT
        </h2>
        <div className="flex-1 section-divider" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-16 items-center">
        {/* Left Column */}
        <motion.div
          className="space-y-6"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p
            className="text-[15px] text-muted leading-[1.8]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            I'm a CS student at Amity University, Noida — specializing in Data Science, graduating July 2027. I build full-stack products and production-grade backend systems.
          </p>
          <p
            className="text-[15px] text-muted leading-[1.8]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            My strongest work is backend-heavy: JWT auth systems with RBAC, REST APIs with Zod validation, real-time apps with Socket.io, and AI pipelines using Google Genkit and the Claude API.
          </p>
          <p
            className="text-[15px] text-muted leading-[1.8]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            Outside of building things, I lead the technical team at Amity's Data Science Club and I'm currently pushing toward AWS certification and Docker proficiency.
          </p>

          <div className="pt-6 flex flex-wrap gap-8 text-[14px]">
            <a
              href="#"
              className="text-text hover:text-accent font-mono underline decoration-border hover:decoration-accent transition-colors underline-offset-8 flex items-center gap-2"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="text-accent">→</span> Download Resume
            </a>
            <a
              href="https://github.com/adi4701"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text hover:text-accent font-mono underline decoration-border hover:decoration-accent transition-colors underline-offset-8 flex items-center gap-2"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span className="text-accent">→</span> View GitHub
            </a>
          </div>
        </motion.div>

        {/* Right Column - Terminal */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
