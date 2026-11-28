import React from "react";
import { motion } from "framer-motion";
import { Project } from "../data/portfolio";
import { ArrowUpRight, Github, Sparkles, Shield } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isSecurity = project.category.toLowerCase().includes("cybersecurity") || project.category.toLowerCase().includes("vapt");
  const primaryUrl = project.link || project.github;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`cinematic-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden border ${
        isSecurity ? "border-emerald-500/20 hover:border-emerald-500/40" : "border-white/[0.07] hover:border-white/[0.18]"
      }`}
    >
      {/* Top Meta Bar */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isSecurity ? "bg-emerald-400 animate-pulse" : "bg-sky-400"}`} />
            <span className="text-xs font-mono tracking-wider text-secondary uppercase">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {project.status && (
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                isSecurity
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                  : "bg-white/[0.04] text-secondary border-white/[0.08]"
              }`}>
                {project.status}
              </span>
            )}
            <span className="text-xs font-mono text-muted">{project.year}</span>
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight mb-3 group-hover:text-emerald-300 transition-colors flex items-center justify-between">
          <span>{project.title}</span>
          {primaryUrl && (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View verified repository for ${project.title}`}
              className="text-muted group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
            >
              <ArrowUpRight className="w-5 h-5" />
            </a>
          )}
        </h3>

        {/* Description */}
        <p className="text-secondary text-sm sm:text-base leading-relaxed mb-6 font-light">
          {project.description}
        </p>

        {/* Highlight Metric Badge */}
        {project.metrics && (
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-xs font-mono text-secondary">
            {isSecurity ? <Shield className="w-3.5 h-3.5 text-emerald-400" /> : <Sparkles className="w-3.5 h-3.5 text-sky-400" />}
            <span className={isSecurity ? "text-emerald-300" : ""}>{project.metrics}</span>
          </div>
        )}
      </div>

      {/* Bottom Technology Tags & Actions */}
      <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-muted text-xs font-mono tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Button: Only rendered when an exact verified repository exists */}
        {project.github && (
          <div className="flex items-center gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-secondary hover:text-white border border-white/[0.06] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 text-xs font-mono"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github className="w-4 h-4" />
              <span>Source</span>
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};
