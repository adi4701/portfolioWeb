"use client";

import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden" suppressHydrationWarning>
      {/* LAYER 1 — Grid */}
      <div 
        className="absolute inset-0"
        suppressHydrationWarning
        style={{
          backgroundImage: `
            repeating-linear-gradient(to right, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 60px),
            repeating-linear-gradient(to bottom, rgba(255,255,255,0.03) 0, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 60px)
          `
        }}
      />

      {/* LAYER 2 — Gradient Orbs */}
      <motion.div
        className="absolute rounded-full"
        suppressHydrationWarning
        style={{
          width: "500px",
          height: "500px",
          background: "#e8c547",
          opacity: 0.07,
          filter: "blur(120px)",
          top: "-10%",
          left: "-10%",
        }}
        animate={{
          x: ["0vw", "20vw"],
          y: ["0vh", "30vh"],
        }}
        transition={{ duration: 18, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />
      
      <motion.div
        className="absolute rounded-full"
        suppressHydrationWarning
        style={{
          width: "600px",
          height: "600px",
          background: "#c44b1e",
          opacity: 0.07,
          filter: "blur(120px)",
          bottom: "-10%",
          right: "-10%",
        }}
        animate={{
          x: ["0vw", "-20vw"],
          y: ["0vh", "-30vh"],
        }}
        transition={{ duration: 22, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />

      <motion.div
        className="absolute rounded-full"
        suppressHydrationWarning
        style={{
          width: "400px",
          height: "400px",
          background: "#1e6b6b",
          opacity: 0.07,
          filter: "blur(120px)",
          top: "40%",
          left: "40%",
        }}
        animate={{
          x: ["0vw", "30vw"],
          y: ["0vh", "-30vh"],
        }}
        transition={{ duration: 25, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }}
      />

      {/* LAYER 3 — Scanlines */}
      <div 
        className="absolute inset-0"
        suppressHydrationWarning
        style={{
          backgroundImage: "repeating-linear-gradient(to bottom, transparent 0, transparent 3px, rgba(0,0,0,0.08) 3px, rgba(0,0,0,0.08) 4px)",
        }}
      />
    </div>
  );
}
