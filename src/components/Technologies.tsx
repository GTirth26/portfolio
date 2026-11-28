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

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 md:mb-16">
            {categories.map((cat) => {
              const isSecurityTab = cat === "Cybersecurity & VAPT";
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                    isActive
                      ? isSecurityTab
                        ? "bg-emerald-400 text-black font-semibold shadow-md shadow-emerald-400/20"
                        : "bg-white text-black font-semibold shadow-md shadow-white/5"
                      : "bg-surface text-secondary hover:text-white border border-border hover:border-border-light"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          <AnimatePresence>
            {filteredTechnologies.map((tech) => {
              const IconComponent = iconMap[tech.iconName] || Layers;
              const isSecurity = tech.category === "Cybersecurity & VAPT";
              return (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  className={`cinematic-card rounded-xl p-4 flex flex-col justify-between group border ${
                    isSecurity ? "border-emerald-500/20 hover:border-emerald-500/40" : "border-white/[0.07] hover:border-white/[0.18]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-lg border transition-colors ${
                      isSecurity
                        ? "bg-emerald-500/[0.08] border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/[0.15]"
                        : "bg-white/[0.03] border-white/[0.06] text-secondary group-hover:text-white group-hover:bg-white/[0.06]"
                    }`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    {tech.level && (
                      <span className={`text-[10px] font-mono uppercase tracking-widest ${
                        isSecurity ? "text-emerald-400" : "text-muted group-hover:text-secondary"
                      }`}>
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
