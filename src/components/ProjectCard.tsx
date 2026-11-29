import React from "react";
import { motion } from "framer-motion";
import { Project } from "../data/portfolio";
import { ArrowUpRight, Github, Shield, Layers } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const isSecurity = project.category.toLowerCase().includes("cybersecurity") || project.category.toLowerCase().includes("vapt");
  const primaryUrl = project.link || project.github;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="cinematic-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group relative border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-300"
    >
      {/* Top Meta Bar */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            {isSecurity ? (
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Layers className="w-3.5 h-3.5 text-emerald-400/80" />
            )}
            <span className="text-xs font-mono text-secondary">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {project.status && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/[0.08] text-emerald-400 border border-emerald-500/20 font-medium">
                {project.status}
              </span>
            )}
            <span className="text-xs font-mono text-muted">{project.year}</span>
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-emerald-400 transition-colors flex items-center justify-between">
          <span>{project.title}</span>
          {primaryUrl && (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View code for ${project.title}`}
              className="text-muted group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </h3>

        {/* Description: Clean and readable */}
        <p className="text-secondary text-sm leading-relaxed mb-5 font-light">
          {project.description}
        </p>

        {/* Practical Implementation Note */}
        {project.metrics && (
          <div className="mb-5 inline-flex items-center gap-2 px-2.5 py-1 rounded bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-emerald-300/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{project.metrics}</span>
          </div>
        )}
      </div>

      {/* Bottom Technology Tags & Actions */}
      <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-white/[0.03] border border-white/[0.05] text-muted text-xs font-mono group-hover:text-secondary transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Button */}
        {project.github && (
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-secondary hover:text-white border border-white/[0.07] hover:border-emerald-500/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 text-xs font-mono"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>
          </div>
        )}
      </div>
    </motion.div>
  );
};
