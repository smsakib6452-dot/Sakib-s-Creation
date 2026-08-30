'use client';

import React, { useState } from 'react';
import SmoothScrollProvider from '@/components/common/SmoothScrollProvider';
import CustomCursor from '@/components/common/CustomCursor';
import Preloader from '@/components/common/Preloader';
import ScrollProgress from '@/components/common/ScrollProgress';
import Navbar from '@/components/common/Navbar';

// Page Sections
import Hero from '@/components/sections/Hero';
import Introduction from '@/components/sections/Introduction';
import InfiniteMarquee from '@/components/sections/InfiniteMarquee';
import SkillsSection from '@/components/sections/SkillsSection';
import FeaturedWorks from '@/components/sections/FeaturedWorks';
import ServicesShowcase from '@/components/sections/ServicesShowcase';
import ProcessSection from '@/components/sections/ProcessSection';
import PlaygroundSection from '@/components/sections/PlaygroundSection';
import LearningJourneySection from '@/components/sections/LearningJourneySection';
import CinematicStatement from '@/components/sections/CinematicStatement';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

// Modals
import ProjectInquiryModal from '@/components/modals/ProjectInquiryModal';
import ProjectDetailModal from '@/components/modals/ProjectDetailModal';
import { Project } from '@/types';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <SmoothScrollProvider>
      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Custom Physics Cursor for Desktop */}
      <CustomCursor />

      {/* Branded Preloader Experience with Authentic Logo */}
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}

      {/* Main Page Content */}
      <main className="relative min-h-screen bg-[#08080a] text-[#f4f4f7] overflow-hidden">
        {/* Floating Minimal Navigation Bar */}
        <Navbar onOpenInquiry={() => setIsInquiryOpen(true)} />

        {/* 1. Hero Section (Interactive Floating Creative Canvas & Authentic Monogram) */}
        <Hero onOpenInquiry={() => setIsInquiryOpen(true)} />

        {/* 2. Introduction & About ("More Than One Skill. One Creative Mind.") */}
        <Introduction />

        {/* Infinite Dynamic Marquee */}
        <InfiniteMarquee />

        {/* 3. Dynamic Skills & Toolchain Matrix */}
        <SkillsSection />

        {/* 4. Selected Work / Featured Projects (Case Studies) */}
        <FeaturedWorks onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* 5. Core Services Showcase */}
        <ServicesShowcase onOpenInquiry={() => setIsInquiryOpen(true)} />

        {/* 6. Creative Process (01 Discover → 06 Launch) */}
        <ProcessSection />

        {/* 7. Creative & AI Playground (Prototypes, Experiments & AI Synergy) */}
        <PlaygroundSection />

        {/* 8. Learning Journey Roadmap ("Still Learning. Still Building.") */}
        <LearningJourneySection />

        {/* 9. Cinematic Typography Brand Statement */}
        <CinematicStatement />

        {/* 10. Final CTA & Interactive Contact Form */}
        <FinalCTA onOpenInquiry={() => setIsInquiryOpen(true)} />

        {/* 11. Minimal Architectural Footer */}
        <Footer />
      </main>

      {/* Modals & Drawers */}
      <ProjectInquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenInquiry={() => setIsInquiryOpen(true)}
        onSelectNextProject={(nextProj) => setSelectedProject(nextProj)}
      />
    </SmoothScrollProvider>
  );
}
