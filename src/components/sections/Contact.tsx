import { Mail, Phone, ExternalLink } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-24" id="contact">
      {/* Heading */}
      <h2
        className="text-[clamp(48px,10vw,80px)] font-bold text-text"
        style={{ fontFamily: "var(--font-display)" }}
      >
        LET&apos;S TALK
      </h2>
      {/* Subtext */}
      <p
        className="mt-4 text-base text-muted"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Open to internships, contract work, and full-time roles in backend and full-stack engineering.
      </p>

      {/* Contact items */}
      <div className="mt-8 flex flex-col gap-4">
        {/* Email */}
        <a
          href="mailto:adityarajwork23@gmail.com"
          className="group flex items-center space-x-2 text-muted hover:text-accent transition-colors"
        >
          <Mail suppressHydrationWarning size={20} />
          <span className="link-underline" style={{ fontFamily: "var(--font-mono)" }}>adityarajwork23@gmail.com</span>
        </a>
        {/* Phone */}
        <div className="group flex items-center space-x-2 text-muted hover:text-accent transition-colors cursor-pointer">
          <Phone suppressHydrationWarning size={20} />
          <span className="link-underline" style={{ fontFamily: "var(--font-mono)" }}>+91 6200893125</span>
        </div>
        {/* LinkedIn */}
        <a
          href="https://linkedin.com/in/aditya-raj-devv"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center space-x-2 text-muted hover:text-accent transition-colors"
        >
          <ExternalLink suppressHydrationWarning size={20} />
          <span className="link-underline" style={{ fontFamily: "var(--font-mono)" }}>linkedin.com/in/aditya-raj-devv</span>
        </a>
        {/* GitHub */}
        <a
          href="https://github.com/adi4701"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center space-x-2 text-muted hover:text-accent transition-colors"
        >
          <ExternalLink suppressHydrationWarning size={20} />
          <span className="link-underline" style={{ fontFamily: "var(--font-mono)" }}>github.com/adi4701</span>
        </a>
      </div>

      {/* Divider */}
      <div className="section-divider my-8" />

      {/* Footer */}
      <p
        className="text-xs text-muted text-center md:text-right"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        Aditya Raj © 2025 · Built with Next.js · Noida, India
      </p>
    </section>
  );
}
