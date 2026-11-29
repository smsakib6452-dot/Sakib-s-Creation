'use client';

import React, { useState } from 'react';
import SmoothScrollProvider from '@/components/common/SmoothScrollProvider';
import CustomCursor from '@/components/common/CustomCursor';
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
import CinematicStatement from '@/components/sections/CinematicStatement';
import FinalCTA from '@/components/sections/FinalCTA';
import Footer from '@/components/sections/Footer';

// Modals
import ProjectInquiryModal from '@/components/modals/ProjectInquiryModal';
import ProjectDetailModal from '@/components/modals/ProjectDetailModal';
import { Project } from '@/types';

export default function Home() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openInquiry = (serviceTitle?: string) => {
    setPreselectedService(serviceTitle);
    setIsInquiryOpen(true);
  };

  const closeInquiry = () => {
    setIsInquiryOpen(false);
    setPreselectedService(undefined);
  };

  return (
    <SmoothScrollProvider>
      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Custom Physics Cursor for Desktop */}
      <CustomCursor />

      {/* Main Page Content */}
      <main className="relative min-h-screen bg-[#08080a] text-[#f4f4f7] overflow-hidden">
        {/* Floating Minimal Navigation Bar */}
        <Navbar onOpenInquiry={() => openInquiry()} />

        {/* 1. Hero Section (Interactive Floating Creative Canvas & Authentic Monogram) */}
        <Hero onOpenInquiry={() => openInquiry()} />

        {/* 2. Introduction & About ("More Than One Skill. One Creative Mind.") */}
        <Introduction />

        {/* Infinite Dynamic Marquee */}
        <InfiniteMarquee />

        {/* 3. Dynamic Skills & Toolchain Matrix */}
        <SkillsSection />

        {/* 4. Selected Work / Featured Projects (Case Studies) */}
        <FeaturedWorks onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* 5. Core Services Showcase */}
        <ServicesShowcase onOpenInquiry={openInquiry} />

        {/* 6. Creative Process (01 Discover → 06 Launch) */}
        <ProcessSection />

        {/* 7. Cinematic Typography Brand Statement */}
        <CinematicStatement />

        {/* 10. Final CTA & Interactive Contact Form */}
        <FinalCTA onOpenInquiry={() => openInquiry()} />

        {/* 11. Minimal Architectural Footer */}
        <Footer />
      </main>

      {/* Modals & Drawers */}
      <ProjectInquiryModal
        key={isInquiryOpen ? (preselectedService ?? 'default') : 'closed'}
        isOpen={isInquiryOpen}
        onClose={closeInquiry}
        initialService={preselectedService}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenInquiry={() => openInquiry()}
        onSelectNextProject={(nextProj) => setSelectedProject(nextProj)}
      />
    </SmoothScrollProvider>
  );
}
