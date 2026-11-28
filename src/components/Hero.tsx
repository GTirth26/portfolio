import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Terminal, Github, Linkedin, Mail, ShieldCheck, Code2 } from "lucide-react";
import { portfolioData } from "../data/portfolio";

export const Hero: React.FC = () => {
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const phrases = portfolioData.personal.headlinePhrases || [];
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || phrases.length <= 1) return;

    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % phrases.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [phrases.length, shouldReduceMotion]);

  const activePhrase = phrases.length > 0 ? phrases[headlineIndex % phrases.length] : "FULL STACK DEVELOPER";

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden">
      {/* Subtle Ambient Background Gradients */}
      <div className="ambient-glow bg-emerald-500/10 w-[420px] h-[420px] top-1/4 -left-36" />
      <div className="ambient-glow bg-sky-500/10 w-[460px] h-[460px] top-1/3 -right-36" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Typography, Mobile Portrait, Identity & CTAs (6 cols on lg) */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Top Row on Mobile: Status + Compact Mobile Avatar */}
            <div className="flex items-center justify-between gap-3 mb-5">
              {/* Availability / Learning Status Badge */}
              <motion.div
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/[0.08] border border-emerald-500/20 w-fit"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-emerald-300 font-medium">
                  {portfolioData.personal.status}
                </span>
              </motion.div>

              {/* Mobile Portrait Avatar (Visible only on mobile/tablet screens < lg) */}
              <div className="lg:hidden flex-shrink-0">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-emerald-500/30 to-sky-500/20 blur-sm opacity-75" />
                  <div className="relative w-16 h-20 xs:w-20 xs:h-24 rounded-xl overflow-hidden bg-black border-2 border-emerald-400/40 shadow-lg shadow-emerald-500/10">
                    <img
                      src={portfolioData.personal.profileImage}
                      alt={portfolioData.personal.profileAlt}
                      loading="eager"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Name / Greeting */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.1 }}
              className="flex items-center gap-2 mb-2"
            >
              <span className="text-xs font-mono tracking-widest text-secondary uppercase font-semibold">
                HI, I'M <span className="text-white">{portfolioData.personal.name}</span>
              </span>
            </motion.div>

            {/* Primary Headline: Balanced Typography */}
            <motion.h1
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.15 }}
              className="text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold tracking-tight text-white uppercase font-display mb-3 leading-tight"
            >
              Full Stack Developer <span className="text-emerald-400">|</span> Cybersecurity & VAPT Enthusiast
            </motion.h1>

            {/* Dynamic Animated Keyword Banner (Reduced-Motion Aware) */}
            {phrases.length > 0 && (
              <div className="min-h-[2.25rem] flex items-center mb-4 sm:mb-5 overflow-hidden">
                {shouldReduceMotion ? (
                  <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-400/[0.06] border border-emerald-400/20 px-3 py-1.5 rounded-lg">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{activePhrase}</span>
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={headlineIndex}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono font-semibold tracking-wider text-emerald-400 uppercase bg-emerald-400/[0.06] border border-emerald-400/20 px-3 py-1.5 rounded-lg"
                    >
                      <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{activePhrase}</span>
                    </motion.div>
                  </AnimatePresence>
                )}
              </div>
            )}

            {/* Short Bio Description */}
            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.2 }}
              className="text-secondary text-sm sm:text-base max-w-xl leading-relaxed mb-6 sm:mb-8 font-light"
            >
              {portfolioData.personal.shortBio}
            </motion.p>

            {/* CTA Controls & Verified Social Links */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.3 }}
              className="flex flex-wrap items-center gap-3 sm:gap-3.5 mb-7 sm:mb-8"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-white text-black hover:bg-emerald-400 hover:text-black transition-all hover:scale-[1.02] active:scale-[0.98] shadow-md shadow-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs font-mono font-medium tracking-wider uppercase bg-surface hover:bg-surface-hover text-secondary hover:text-white border border-border hover:border-emerald-500/40 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <span>Contact Me</span>
              </a>

              {/* Verified Quick Socials */}
              <div className="flex items-center gap-2 sm:ml-2 sm:pl-3 sm:border-l sm:border-white/[0.08]">
                <a
                  href={portfolioData.personal.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-secondary hover:text-white border border-white/[0.06] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  aria-label="Tirth Gandhi GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={portfolioData.personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-secondary hover:text-white border border-white/[0.06] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  aria-label="Tirth Gandhi LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${portfolioData.personal.contact.email}`}
                  className="p-2.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] text-secondary hover:text-white border border-white/[0.06] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                  aria-label="Email Tirth Gandhi"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Authentic Focus Areas */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5, delay: shouldReduceMotion ? 0 : 0.4 }}
              className="grid grid-cols-3 gap-3 sm:gap-6 pt-5 border-t border-white/[0.08]"
            >
              {portfolioData.personal.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-sm sm:text-base font-bold font-mono text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-muted font-mono uppercase tracking-wider mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: Full Cinematic Terminal Portrait Card (Visible on lg screens and up) */}
          <div className="hidden lg:flex lg:col-span-6 justify-end w-full">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[390px] xl:max-w-[420px]"
            >
              {/* Subtle Refined Ambient Rim Glow */}
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-sky-500/10 blur-lg opacity-60 pointer-events-none" />
              
              <div className="cinematic-card relative rounded-2xl p-4 overflow-hidden w-full border border-emerald-500/25 hover:border-emerald-500/40 transition-all">
                
                {/* Top Terminal Bar (DEVELOPER PROFILE) */}
                <div className="flex items-center justify-between px-2.5 py-2 mb-3 border-b border-white/[0.06] text-xs font-mono text-muted">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-secondary font-semibold uppercase tracking-wider text-[11px]">
                      TIRTH GANDHI · DEV & SECURITY
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider">
                      DEVELOPER PROFILE
                    </span>
                  </div>
                </div>

                {/* Profile Portrait Container (Full color natural portrait, zero grayscale/darkening overlay) */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-black border border-emerald-500/25 shadow-inner">
                  <img
                    src={portfolioData.personal.profileImage}
                    alt={portfolioData.personal.profileAlt}
                    loading="eager"
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.01]"
                  />
                  
                  {/* Compact Floating Badges on the Image */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5 pointer-events-none">
                    <div className="px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-emerald-500/30 text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 shadow-sm">
                      <Code2 className="w-3 h-3 text-emerald-400" />
                      <span>Full Stack Web & AI</span>
                    </div>

                    <div className="px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-md border border-emerald-500/30 text-[11px] font-mono text-emerald-400 flex items-center gap-1 shadow-sm">
                      <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      <span>VAPT Enthusiast</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Core Pillars */}
                <div className="mt-3 grid grid-cols-3 gap-2 pt-2.5 border-t border-white/[0.06] text-center">
                  <div className="p-1.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20">
                    <span className="text-[9px] font-mono text-white/80 uppercase block">Engineering</span>
                    <span className="text-[11px] font-mono text-emerald-400 font-medium">React & Node.js</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20">
                    <span className="text-[9px] font-mono text-white/80 uppercase block">Security Focus</span>
                    <span className="text-[11px] font-mono text-emerald-400 font-medium">OWASP & VAPT</span>
                  </div>
                  <div className="p-1.5 rounded-lg bg-emerald-500/[0.04] border border-emerald-500/20">
                    <span className="text-[9px] font-mono text-white/80 uppercase block">Backend / APIs</span>
                    <span className="text-[11px] font-mono text-emerald-400 font-medium">PHP, Python, SQL</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
