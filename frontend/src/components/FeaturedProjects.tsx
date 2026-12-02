import React from "react";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { portfolioData } from "../data/portfolio";
import { ArrowUpRight } from "lucide-react";

export const FeaturedProjects: React.FC = () => {
  // Only render projects explicitly designated as featured === true
  const featuredProjects = portfolioData.projects.filter((project) => project.featured);

  return (
    <section id="projects" className="py-24 relative border-t border-white/[0.06] scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14">
          <SectionHeading
            tagline="Selected Works"
            title="Featured Projects & Security Labs"
            description="Web applications and security lab tools I have designed, built, and tested."
          />

          <a
            href={portfolioData.personal.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-6 md:mb-14 inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 transition-colors group focus:outline-none focus-visible:underline"
          >
            <span>All repositories on GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Projects Grid: Rendering only projects with featured === true */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
