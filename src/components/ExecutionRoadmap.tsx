import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { portfolioData } from "../data/portfolio";
import { CheckCircle2 } from "lucide-react";

export const ExecutionRoadmap: React.FC = () => {
  return (
    <section id="roadmap" className="py-24 relative border-t border-white/[0.06] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          number="05"
          tagline="WORKFLOW & METHODOLOGY"
          title="ENGINEERING & TESTING LIFECYCLE"
          description="A structured, spec-driven development workflow integrating security awareness, modular architecture, and quality assurance."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 relative">
          {portfolioData.roadmap.map((stage, index) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="cinematic-card rounded-2xl p-6 flex flex-col justify-between relative group hover:border-emerald-500/30 transition-all"
            >
              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-white/[0.06] text-white tracking-widest">
                    PHASE {stage.step}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>

                <h3 className="text-base font-bold text-white uppercase tracking-tight mb-2 group-hover:text-emerald-300 transition-colors">
                  {stage.title}
                </h3>

                <p className="text-secondary text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {stage.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="pt-4 border-t border-white/[0.06] space-y-2">
                <span className="text-[10px] font-mono tracking-widest text-muted uppercase block">
                  Key Deliverables:
                </span>
                {stage.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-mono text-secondary">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
