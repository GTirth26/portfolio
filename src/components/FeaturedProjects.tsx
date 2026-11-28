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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            number="01"
            tagline="PRACTICAL WORK & SECURITY LABS"
            title="FEATURED PROJECTS"
            description="Curated web applications, AI integrations, and cybersecurity tooling developed with practical rigor."
          />

          <a
            href={portfolioData.personal.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-8 md:mb-16 inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-secondary hover:text-emerald-400 transition-colors group focus:outline-none focus-visible:underline"
          >
            <span>View All Repositories</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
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
