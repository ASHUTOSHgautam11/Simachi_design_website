import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import CompanyStory from './components/CompanyStory';
import TeamSection from './components/TeamSection';
import ManufacturingExcellence from './components/ManufacturingExcellence';
import SustainabilityCommitment from './components/SustainabilityCommitment';
import AwardsRecognition from './components/AwardsRecognition';

const AboutUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us - Simachi Designs | Premium Flooring Solutions Since 1995</title>
        <meta 
          name="description" 
          content="Discover Simachi Designs' journey from a family business to India's premier flooring solutions provider. Learn about our commitment to quality, sustainability, and innovation in crafting foundations for life's most important moments." 
        />
        <meta 
          name="keywords" 
          content="Simachi Designs history, flooring company story, sustainable manufacturing, team expertise, awards recognition, quality certifications, innovation leadership" 
        />
        <meta property="og:title" content="About Simachi Designs - Crafting Excellence Since 1995" />
        <meta 
          property="og:description" 
          content="Three decades of innovation in premium flooring solutions. Meet our team, discover our sustainable practices, and learn why we're India's trusted flooring partner." 
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://simachidesigns.com/about-us" />
        <link rel="canonical" href="https://simachidesigns.com/about-us" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <CompanyStory />
          <TeamSection />
          <ManufacturingExcellence />
          <SustainabilityCommitment />
          <AwardsRecognition />
        </main>

        {/* Footer */}
        <footer className="bg-secondary text-white py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              {/* Company Info */}
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-primary to-conversion-accent rounded-lg flex items-center justify-center">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                      <path d="M3 21L12 2L21 21H3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 18H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xl font-accent font-semibold">Simachi</div>
                    <div className="text-sm opacity-80">Designs</div>
                  </div>
                </div>
                <p className="text-sm opacity-80 leading-relaxed mb-4">
                  Designing tomorrow's foundations today with premium flooring solutions that transform spaces and create lasting impressions.
                </p>
                <div className="text-sm opacity-60">
                  Crafting Excellence Since 1995
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Company</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li><a href="/about-us" className="hover:text-primary transition-colors">About Us</a></li>
                  <li><a href="/project-showcase" className="hover:text-primary transition-colors">Our Projects</a></li>
                  <li><a href="/trade-portal" className="hover:text-primary transition-colors">Trade Portal</a></li>
                  <li><a href="/contact-consultation" className="hover:text-primary transition-colors">Contact</a></li>
                </ul>
              </div>

              {/* Products */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Solutions</h4>
                <ul className="space-y-2 text-sm opacity-80">
                  <li><a href="/product-catalog" className="hover:text-primary transition-colors">Product Catalog</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Commercial Flooring</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Residential Solutions</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Sustainability</a></li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Get in Touch</h4>
                <div className="space-y-3 text-sm opacity-80">
                  <div>
                    <div className="font-medium">Head Office</div>
                    <div>Mumbai, Maharashtra</div>
                  </div>
                  <div>
                    <div className="font-medium">Phone</div>
                    <div>+91 98765 43210</div>
                  </div>
                  <div>
                    <div className="font-medium">Email</div>
                    <div>info@simachidesigns.com</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-sm opacity-60 mb-4 md:mb-0">
                © {new Date()?.getFullYear()} Simachi Designs. All rights reserved.
              </div>
              <div className="flex space-x-6 text-sm opacity-60">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-primary transition-colors">Sitemap</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default AboutUs;