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
          tagline="Workflow"
          title="How I Build & Test"
          description="A disciplined process from architectural planning and clean UI to secure backend logic and lab testing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 md:mt-12 relative">
          {portfolioData.roadmap.map((stage, index) => (
            <motion.div
              key={stage.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="cinematic-card rounded-2xl p-6 flex flex-col justify-between relative group border border-white/[0.08] hover:border-emerald-500/30 transition-all"
            >
              <div>
                {/* Step Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/20">
                    Step {stage.step}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                </div>

                <h3 className="text-base font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {stage.title}
                </h3>

                <p className="text-secondary text-xs sm:text-sm leading-relaxed mb-6 font-light">
                  {stage.description}
                </p>
              </div>

              {/* Deliverables List */}
              <div className="pt-4 border-t border-white/[0.06] space-y-2">
                <span className="text-[10px] font-mono tracking-wider text-muted uppercase block">
                  Focus points:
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
