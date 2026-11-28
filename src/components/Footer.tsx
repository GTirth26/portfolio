import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-white/[0.06] bg-background relative z-10 text-xs font-mono text-muted">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Rights */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <span className="text-white font-semibold uppercase tracking-wider">
            {portfolioData.personal.name}
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>Full Stack & Cybersecurity Portfolio</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>© {new Date().getFullYear()}</span>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-4">
          <a
            href={portfolioData.personal.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="text-secondary hover:text-emerald-400 transition-colors p-1"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="text-secondary hover:text-emerald-400 transition-colors p-1"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${portfolioData.personal.contact.email}`}
            aria-label="Send Email"
            className="text-secondary hover:text-emerald-400 transition-colors p-1"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Back to top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-secondary hover:text-white transition-colors p-2 rounded-lg bg-surface border border-border hover:border-emerald-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
          aria-label="Back to top"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
        </button>

      </div>
    </footer>
  );
};
