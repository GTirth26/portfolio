import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { portfolioData } from "../data/portfolio";
import {
  Atom,
  Code2,
  Code,
  Palette,
  Server,
  Terminal,
  Cpu,
  Workflow,
  Bot,
  Scan,
  Globe,
  GitBranch,
  Database,
  Zap,
  Shield,
  ShieldCheck,
  Radio,
  Lock,
  Layers,
  Activity,
  Sparkles,
} from "lucide-react";

export const Technologies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("All");

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Databases & DevOps",
    "AI Development",
    "Cybersecurity & VAPT",
  ];

  const iconMap: Record<string, React.ElementType> = {
    Atom,
    Code2,
    Code,
    Palette,
    Server,
    Terminal,
    Cpu,
    Workflow,
    Bot,
    Scan,
    Globe,
    GitBranch,
    Database,
    Zap,
    Shield,
    ShieldCheck,
    Radio,
    Lock,
    Activity,
    Sparkles,
  };

  const filteredTechnologies =
    activeTab === "All"
      ? portfolioData.technologies
      : portfolioData.technologies.filter((tech) => tech.category === activeTab);

  return (
    <section id="skills" className="py-24 relative border-t border-white/[0.06] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            number="02"
            tagline="TECHNICAL ARSENAL & TOOLING"
            title="TECHNOLOGIES & SKILLS"
            description="Core tools, languages, frameworks, and security testing suites leveraged across software engineering and lab assessments."
          />

          {/* Category Tabs with Animated Spring Effects */}
          <div className="flex flex-wrap gap-2 mb-8 md:mb-16">
            {categories.map((cat) => {
              const isSecurityTab = cat === "Cybersecurity & VAPT";
              const isActive = activeTab === cat;
              return (
                <motion.button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer ${
                    isActive
                      ? isSecurityTab
                        ? "bg-emerald-400 text-black font-semibold shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50"
                        : "bg-white text-black font-semibold shadow-md shadow-white/10 ring-2 ring-white/50"
                      : "bg-surface text-secondary hover:text-white border border-border hover:border-emerald-500/40"
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Tech Grid with Staggered Entrance & Interactive Hover Animations */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredTechnologies.map((tech, index) => {
              const IconComponent = iconMap[tech.iconName] || Layers;
              const isSecurity = tech.category === "Cybersecurity & VAPT";
              return (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, y: 20, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{
                    y: -5,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 350, damping: 20 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    duration: 0.35,
                    delay: (index % 8) * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`cinematic-card rounded-xl p-4 flex flex-col justify-between group border cursor-default transition-all duration-300 ${
                    isSecurity
                      ? "border-emerald-500/20 hover:border-emerald-400/60 hover:shadow-lg hover:shadow-emerald-500/10"
                      : "border-white/[0.07] hover:border-white/30 hover:shadow-lg hover:shadow-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-2.5 rounded-lg border transition-all duration-300 group-hover:scale-110 ${
                        isSecurity
                          ? "bg-emerald-500/[0.08] border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/[0.2] group-hover:border-emerald-400/40"
                          : "bg-white/[0.03] border-white/[0.06] text-secondary group-hover:text-white group-hover:bg-white/[0.08]"
                      }`}
                    >
                      <IconComponent className="w-4 h-4 transition-transform duration-300 group-hover:rotate-6" />
                    </div>
                    {tech.level && (
                      <span
                        className={`text-[10px] font-mono uppercase tracking-widest transition-colors ${
                          isSecurity
                            ? "text-emerald-400 font-semibold"
                            : "text-muted group-hover:text-secondary"
                        }`}
                      >
                        {tech.level}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight group-hover:text-emerald-300 transition-colors">
                      {tech.name}
                    </h3>
                    <p className="text-[11px] font-mono text-muted mt-0.5">{tech.category}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
