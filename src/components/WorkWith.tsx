import React from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { portfolioData } from "../data/portfolio";
import { Layers, Bot, ShieldCheck, Database, FlaskConical } from "lucide-react";

export const WorkWith: React.FC = () => {
  const iconMap: Record<string, React.ElementType> = {
    Layers,
    Bot,
    ShieldCheck,
    Database,
  };

  return (
    <section id="services" className="py-24 relative border-t border-white/[0.06] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <SectionHeading
          number="04"
          tagline="SERVICES & CAPABILITIES"
          title="AREAS OF WORK & EXPERTISE"
          description="Software development capabilities and specialized technical interests, distinguished honestly between production development and ongoing security lab research."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {portfolioData.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Layers;
            const isLab = service.isLabFocus;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`cinematic-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group border ${
                  isLab
                    ? "border-emerald-500/20 hover:border-emerald-500/40"
                    : "border-white/[0.07] hover:border-white/[0.18]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-3 rounded-xl border transition-all ${
                      isLab
                        ? "bg-emerald-500/[0.08] border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/[0.15]"
                        : "bg-white/[0.04] border-white/[0.08] text-white group-hover:scale-105"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isLab && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <FlaskConical className="w-3 h-3" />
                          <span>LAB & RESEARCH</span>
                        </span>
                      )}
                      <span className="font-mono text-xs text-muted tracking-widest uppercase">
                        FOCUS {service.id}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-3 group-hover:text-emerald-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-secondary text-sm md:text-base leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-6 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono tracking-wider border ${
                        isLab
                          ? "bg-emerald-500/[0.04] border-emerald-500/15 text-emerald-300/80"
                          : "bg-white/[0.03] border-white/[0.06] text-muted"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
