'use client';

import React, { useState } from 'react';
import SmoothScrollProvider from '@/components/common/SmoothScrollProvider';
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

      {/* Main Page Content */}
      <main className="relative min-h-screen bg-paper text-ink overflow-x-clip">
        {/* Floating Minimal Navigation Bar */}
        <Navbar onOpenInquiry={() => openInquiry()} />

        {/* 1. Hero Section (with Meta Row) */}
        <Hero onOpenInquiry={() => openInquiry()} />

        {/* 2. Selected Work / Project Stack */}
        <FeaturedWorks onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* 3. Core Services Showcase */}
        <ServicesShowcase onOpenInquiry={openInquiry} />

        {/* 4. Introduction & About */}
        <Introduction />

        {/* Infinite Dynamic Marquee */}
        <InfiniteMarquee />

        {/* 5. Dynamic Skills & Toolchain Matrix */}
        <SkillsSection />

        {/* 6. Creative Process */}
        <ProcessSection />

        {/* 7. Typography Brand Statement */}
        <CinematicStatement />

        {/* 8. Contact Section */}
        <FinalCTA onOpenInquiry={() => openInquiry()} />

        {/* 9. Minimal Architectural Footer */}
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
