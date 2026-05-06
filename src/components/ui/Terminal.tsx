"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

const terminalLines = [
  { text: "$ whoami", isCommand: true },
  { text: "aditya-raj — full-stack & backend engineer", isCommand: false },
  { text: "", isCommand: false },
  { text: "$ cat skills.txt", isCommand: true },
  { text: "Next.js · Node.js · MongoDB · TypeScript · Docker", isCommand: false },
  { text: "", isCommand: false },
  { text: "$ ls projects/", isCommand: true },
  { text: "MoodSync  FinLedger  ReferralHub  CodeStash  JobScraper  Aura", isCommand: false },
  { text: "", isCommand: false },
  { text: "$ status", isCommand: true },
  { text: "✓ Open to internships and SWE roles", isCommand: false },
];

export default function Terminal() {
  const [visibleChars, setVisibleChars] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (inView) {
      setStarted(true);
    }
  }, [inView]);

  useEffect(() => {
    if (!started) return;

    const schedule: { delay: number }[] = [];
    let currentDelay = 0;
    
    terminalLines.forEach((line, lineIdx) => {
      // 400ms gap before each line
      if (lineIdx > 0) currentDelay += 400;
      
      if (line.text === "") {
        schedule.push({ delay: currentDelay });
        return;
      }

      for (let i = 0; i < line.text.length; i++) {
        // output prints faster (10ms) than commands (80ms)
        currentDelay += line.isCommand ? 80 : 10; 
        schedule.push({ delay: currentDelay });
      }
    });

    const timeouts: NodeJS.Timeout[] = [];
    
    schedule.forEach((item, index) => {
      const t = setTimeout(() => {
        setVisibleChars(index + 1);
      }, item.delay);
      timeouts.push(t);
    });

    return () => timeouts.forEach(clearTimeout);
  }, [started]);

  const renderedLines: string[] = [];
  let charCount = 0;
  
  for (let i = 0; i < terminalLines.length; i++) {
    const lineStr = terminalLines[i].text;
    if (lineStr === "") {
      renderedLines.push("");
      charCount += 1;
      if (charCount >= visibleChars) break;
      continue;
    }

    const remainingChars = visibleChars - charCount;
    if (remainingChars <= 0) break;
    
    if (remainingChars >= lineStr.length) {
      renderedLines.push(lineStr);
      charCount += lineStr.length;
    } else {
      renderedLines.push(lineStr.substring(0, remainingChars));
      charCount += remainingChars;
      break;
    }
  }

  const totalChars = terminalLines.reduce((acc, line) => acc + (line.text === "" ? 1 : line.text.length), 0);
  const isComplete = visibleChars >= totalChars;

  return (
    <div 
      ref={ref}
      className="w-full bg-[#0d0d0d] border border-border rounded-none flex flex-col overflow-hidden shadow-2xl"
    >
      {/* Top Bar */}
      <div className="flex items-center px-4 py-3 border-b border-border bg-surface">
        <div className="flex space-x-2 mr-4">
          <div className="w-3 h-3 rounded-full bg-[#e84747]" />
          <div className="w-3 h-3 rounded-full bg-[#e8c547]" />
          <div className="w-3 h-3 rounded-full bg-[#47e86b]" />
        </div>
        <div 
          className="flex-1 text-center text-[12px] text-muted font-mono pr-8"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          aditya@portfolio ~
        </div>
      </div>

      {/* Terminal Content */}
      <div 
        className="p-6 text-[13px] leading-[1.8] min-h-[300px]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {renderedLines.map((line, idx) => {
          const isLast = idx === renderedLines.length - 1;
          return (
            <div 
              key={idx} 
              className={`min-h-[23px] ${
                line.startsWith("$") ? "text-accent" : "text-muted"
              }`}
            >
              {line.startsWith("$") ? (
                <>
                  <span className="text-muted">$ </span>
                  {line.substring(2)}
                </>
              ) : (
                line
              )}
              {isLast && !isComplete && (
                <span className="inline-block w-2.5 h-[15px] bg-accent ml-1 align-middle animate-pulse" />
              )}
            </div>
          );
        })}
        {isComplete && (
          <div className="min-h-[23px]">
            <span className="inline-block w-2.5 h-[15px] bg-accent animate-pulse align-middle" />
          </div>
        )}
      </div>
    </div>
  );
}
