import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { portfolioData } from "../data/portfolio";
import { MapPin, Mail, Phone, ExternalLink, CheckCircle2, ShieldCheck, Code2, Terminal } from "lucide-react";

export const ProfileSection: React.FC = () => {
  const metaItems = [
    { label: "LOCATION", value: portfolioData.personal.location, icon: MapPin },
    { label: "EMAIL", value: portfolioData.personal.contact.email, icon: Mail },
    { label: "PHONE", value: portfolioData.personal.contact.phone, icon: Phone },
    { label: "STATUS", value: "Open to Roles & Security Research", icon: CheckCircle2 },
  ];

  return (
    <section id="about" className="py-24 relative border-t border-white/[0.06] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          number="03"
          tagline="BACKGROUND & TECHNICAL DIRECTION"
          title="ENGINEERING & SECURITY PERSPECTIVE"
          description="Combining modern full-stack web development with a security-first mindset and continuous vulnerability assessment learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-12">
          
          {/* Left Column: Profile Card & Quick Info (5 cols) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="cinematic-card rounded-2xl p-6 sm:p-8 relative border border-emerald-500/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-emerald-500/30 bg-black flex-shrink-0 shadow-sm">
                  <img
                    src={portfolioData.personal.profileImage}
                    alt={portfolioData.personal.profileAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-tight">
                    {portfolioData.personal.name}
                  </h3>
                  <p className="text-xs font-mono text-emerald-400 mt-0.5">
                    {portfolioData.personal.role}
                  </p>
                </div>
              </div>

              {/* Metadata List */}
              <div className="space-y-4 pt-4 border-t border-white/[0.06]">
                {metaItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-secondary mt-0.5">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono tracking-widest text-muted uppercase">
                          {item.label}
                        </span>
                        <span className="text-xs font-mono text-secondary mt-0.5">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${portfolioData.personal.contact.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold uppercase bg-white text-black hover:bg-emerald-400 hover:text-black transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <span>Email Me</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={portfolioData.personal.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono uppercase bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/[0.08] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative & Pillars (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-6 text-secondary text-base md:text-lg leading-relaxed font-light"
            >
              <p>
                Hello! I am <span className="text-white font-medium">Tirth Gandhi</span>, a developer based in Gujarat, India, with a dual focus on full-stack web engineering and practical cybersecurity fundamentals.
              </p>
              <p>
                In my software development work, I build clean, performant web applications using <span className="text-white font-medium">React, Next.js, Node.js, and PHP/Laravel</span>, emphasizing modular architecture, clean state handling, and structured database queries.
              </p>
              <p>
                Alongside development, I actively study <span className="text-emerald-400 font-medium">vulnerability assessment and penetration testing (VAPT)</span>, investigating how vulnerabilities like SQL injection, cross-site scripting (XSS), and insecure configurations manifest in web applications, and how to build defenses from the ground up.
              </p>
            </motion.div>

            {/* Core Pillars Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-white/[0.06]"
            >
              <div className="p-4 rounded-xl bg-surface border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center gap-2 text-white font-mono text-xs font-semibold uppercase mb-1.5">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  <span>Full Stack Development</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Translating real-world requirements into modular components, resilient REST APIs, and structured relational database models.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-surface border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase mb-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>VAPT & Security Labs</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Hands-on vulnerability testing against the OWASP Top 10, exploring automated security scripting and defensive remediation.
                </p>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
