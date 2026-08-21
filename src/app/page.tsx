"use client";

import React, { useState } from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import ParticleBackground from "@/components/common/ParticleBackground";
import Navbar from "@/components/common/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import MobileAppSimulator from "@/components/showcase/MobileAppSimulator";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import ProjectDetailModal from "@/components/projects/ProjectDetailModal";
import SkillsMatrix from "@/components/skills/SkillsMatrix";
import ExperienceTimeline from "@/components/experience/ExperienceTimeline";
import AwardsSection from "@/components/achievements/AwardsSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/common/Footer";
import { Project } from "@/data/portfolioData";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-[#090d16] text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 font-sans antialiased overflow-x-hidden">
        {/* Ambient Canvas Background */}
        <ParticleBackground />

        {/* Sticky Glassmorphic Navigation */}
        <Navbar />

        {/* Main Content Sections */}
        <main className="relative z-10">
          {/* Hero Section */}
          <HeroSection />

          {/* Interactive Mobile Smartphone Simulator */}
          <MobileAppSimulator onSelectProject={(p) => setSelectedProject(p)} />

          {/* Filterable Projects Showcase */}
          <ProjectsGrid onSelectProject={(p) => setSelectedProject(p)} />

          {/* Technical Skills & Ecosystem Matrix */}
          <SkillsMatrix />

          {/* Work Experience Timeline */}
          <ExperienceTimeline />

          {/* Education & Academic Awards */}
          <AwardsSection />

          {/* Contact Section */}
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Project Deep-Dive Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </LanguageProvider>
  );
}
