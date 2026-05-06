"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "hero", label: "Hero" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function DotNav() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -40% 0px", // triggers when section is somewhat in middle of viewport
        threshold: 0,
      }
    );

    SECTIONS.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 flex-col gap-5 z-50">
      {SECTIONS.map(({ id, label }) => {
        const isActive = activeSection === id;

        return (
          <div key={id} className="relative group flex items-center justify-end h-6">
            {/* Tooltip */}
            <div className="absolute right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
              <div 
                className="bg-surface border border-border text-text px-2 py-1 whitespace-nowrap text-[11px]"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {label}
              </div>
            </div>

            {/* Dot */}
            <button
              suppressHydrationWarning
              onClick={() => handleClick(id)}
              aria-label={`Scroll to ${label}`}
              className={`w-[6px] h-[6px] rounded-full transition-all duration-300 outline-none ${
                isActive
                  ? "bg-accent"
                  : "bg-transparent border border-muted"
              }`}
              style={{
                boxShadow: isActive ? "0 0 0 4px rgba(232,197,71,0.15)" : "none",
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
