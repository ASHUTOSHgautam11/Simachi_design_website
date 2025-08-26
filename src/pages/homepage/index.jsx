import React from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import ProductDiscoverySection from './components/ProductDiscoverySection';
import ProjectShowcaseSection from './components/ProjectShowcaseSection';
import SustainabilitySection from './components/SustainabilitySection';
import TrustSignalsSection from './components/TrustSignalsSection';
import CTASection from './components/CTASection';

const Homepage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section with Before/After Reveal */}
        <HeroSection />
        
        {/* Interactive Product Discovery */}
        <ProductDiscoverySection />
        
        {/* Project Showcase Carousel */}
        <ProjectShowcaseSection />
        
        {/* Sustainability Commitment */}
        <SustainabilitySection />
        
        {/* Trust Signals & Social Proof */}
        <TrustSignalsSection />
        
        {/* Call to Action Section */}
        <CTASection />
      </main>
      {/* Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-conversion-accent rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M3 21L12 2L21 21H3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 18H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <div className="text-xl font-accent font-semibold">Simachi</div>
                  <div className="text-sm text-white/80 -mt-1">Designs</div>
                </div>
              </div>
              <p className="text-white/80 text-sm">
                Designing tomorrow's foundations today with premium carpet tiles that combine innovation, sustainability, and unmatched quality.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="/product-catalog" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="/project-showcase" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="/about-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/trade-portal" className="hover:text-white transition-colors">Trade Portal</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li><a href="/contact-consultation" className="hover:text-white transition-colors">Design Consultation</a></li>
                <li><a href="/contact-consultation" className="hover:text-white transition-colors">Installation</a></li>
                <li><a href="/contact-consultation" className="hover:text-white transition-colors">Maintenance</a></li>
                <li><a href="/contact-consultation" className="hover:text-white transition-colors">Custom Solutions</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-white/80">
                <div>123 Design District, Mumbai</div>
                <div>Maharashtra 400001, India</div>
                <div>+91 98765 43210</div>
                <div>info@simachidesigns.com</div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-white/80">
              © {new Date()?.getFullYear()} Simachi Designs. All rights reserved.
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-white/80 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/80 hover:text-white transition-colors">Sustainability</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;