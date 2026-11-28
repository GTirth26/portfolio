import React from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { Technologies } from "./components/Technologies";
import { ProfileSection } from "./components/ProfileSection";
import { WorkWith } from "./components/WorkWith";
import { ExecutionRoadmap } from "./components/ExecutionRoadmap";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-primary selection:bg-emerald-500/20 selection:text-white relative overflow-x-hidden">
      {/* Fixed Sticky Header */}
      <Navbar />

      {/* Main Content Sections in Strategic Order */}
      <main>
        {/* 1. Hero: First impression, professional identity, profile portrait & primary CTAs */}
        <Hero />

        {/* 2. Featured Projects: Immediate practical proof of work right after Hero */}
        <FeaturedProjects />

        {/* 3. Technologies & Skills: Grouped Technical Arsenal including Cybersecurity & VAPT */}
        <Technologies />

        {/* 4. Profile Section: Authentic background, engineering philosophy, and values */}
        <ProfileSection />

        {/* 5. Work With: Services & Capabilities (Dev, AI, and VAPT Lab Testing) */}
        <WorkWith />

        {/* 6. Execution Roadmap: Spec-driven development & security methodology */}
        <ExecutionRoadmap />

        {/* 7. Contact Section: Direct channels & verified lead dispatch */}
        <ContactSection />
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
}
