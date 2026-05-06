"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

function useCountUp(target: number, inView: boolean, duration: number = 1.5) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(0, target, {
        duration,
        ease: "easeOut",
        onUpdate: (value) => setCount(Math.round(value)),
      });
      return () => controls.stop();
    }
  }, [target, duration, inView]);

  return count;
}

const statsData = [
  { target: 6, suffix: "+", label: "Projects Shipped" },
  { target: 3, suffix: "+", label: "Internship & Club Roles" },
  { target: 5, suffix: "", label: "Core Tech Stacks" },
  { target: 2027, suffix: "", label: "Available Full-Time" },
];

function StatItem({ target, suffix, label, inView }: { target: number; suffix: string; label: string; inView: boolean }) {
  const current = useCountUp(target, inView, 2);

  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div
        className="text-[48px] font-extrabold text-accent leading-none mb-3"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {current}
        {suffix}
      </div>
      <div
        className="text-[12px] uppercase tracking-widest text-muted"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {label}
      </div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <section ref={ref} className="w-full bg-surface border-y border-border py-8">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
        {statsData.map((stat, idx) => (
          <StatItem
            key={idx}
            target={stat.target}
            suffix={stat.suffix}
            label={stat.label}
            inView={inView}
          />
        ))}
      </div>
    </section>
  );
}
