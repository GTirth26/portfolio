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
          tagline="Capabilities"
          title="What I Build & Explore"
          description="Key areas of software development and practical security testing I actively work on."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 md:mt-12">
          {portfolioData.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Layers;
            const isLab = service.isLabFocus;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="cinematic-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl border bg-emerald-500/[0.08] border-emerald-500/20 text-emerald-400 group-hover:bg-emerald-500/[0.18] group-hover:border-emerald-400/40 group-hover:scale-105 transition-all">
                      <IconComponent className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-2">
                      {isLab && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <FlaskConical className="w-3 h-3" />
                          <span>Lab Practice</span>
                        </span>
                      )}
                      <span className="font-mono text-xs text-muted">
                        0{service.id}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5 group-hover:text-emerald-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-secondary text-sm leading-relaxed mb-6 font-light">
                    {service.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-xs font-mono border bg-white/[0.02] border-white/[0.06] text-muted group-hover:text-secondary transition-colors"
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
