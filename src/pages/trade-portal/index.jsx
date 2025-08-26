import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import LoginSection from './components/LoginSection';
import ResourcesSection from './components/ResourcesSection';
import ToolsSection from './components/ToolsSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import SupportSection from './components/SupportSection';

const TradePortal = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <LoginSection />
        <ResourcesSection />
        <ToolsSection />
        <CaseStudiesSection />
        <SupportSection />
      </main>
    </div>
  );
};

export default TradePortal;