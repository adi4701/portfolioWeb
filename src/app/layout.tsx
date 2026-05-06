import type { Metadata, Viewport } from "next";
import { Syne, DM_Mono } from "next/font/google";
import "./globals.css";
import Background from "@/components/ui/Background";
import DotNav from "@/components/ui/DotNav";
import ScrollProgress from "@/components/ui/ScrollProgress";

// Load fonts with required weights
const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
  variable: "--font-display",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Aditya Raj — Full-Stack & Backend Engineer",
  description: "CS student at Amity University building full-stack products, REST APIs, and AI-powered tools. Available for internships.",
  openGraph: {
    title: "Aditya Raj — Full-Stack & Backend Engineer",
    description: "CS student at Amity University building full-stack products, REST APIs, and AI-powered tools. Available for internships.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${dmMono.variable} font-sans`} suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className="min-h-screen bg-bg text-text font-mono" suppressHydrationWarning>
        <ScrollProgress />
        <Background />
        <DotNav />
        {/* Hire badge */}
        <a
          href="#contact"
          className="fixed top-6 right-6 z-50 flex items-center space-x-2 text-accent px-3 py-1.5 border border-transparent hover:bg-surface hover:border-border transition-colors rounded-none"
        >
          <span className="inline-block w-1.5 h-1.5 bg-green-500 rounded-full" style={{ animation: "pulse-green 1.5s infinite" }}></span>
          <span className="text-[11px] font-mono uppercase tracking-widest" style={{ fontFamily: "var(--font-mono)" }}>AVAILABLE FOR HIRE</span>
        </a>
        {/* Cursor dot */}
        <div id="cursor-dot" suppressHydrationWarning />
        <main className="max-w-5xl mx-auto px-6 md:px-8 pt-8 flex flex-col" style={{ maxWidth: "1100px" }}>
          {children}
          {/* Cursor movement script */}
          <script dangerouslySetInnerHTML={{ __html: `
            (function(){
              const cursor=document.getElementById('cursor-dot');
              if(!cursor) return;
              document.addEventListener('mousemove',e=>{
                cursor.style.left=e.clientX+'px';
                cursor.style.top=e.clientY+'px';
              });
            })();
          `}} />
        </main>
      </body>
    </html>
  );
}
