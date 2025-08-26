import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import ContactForm from './components/ContactForm';
import ConsultationBooking from './components/ConsultationBooking';
import ContactInfo from './components/ContactInfo';
import SampleRequest from './components/SampleRequest';

const ContactConsultation = () => {
  const [activeTab, setActiveTab] = useState('contact');

  const tabs = [
    {
      id: 'contact',
      label: 'Contact Us',
      icon: 'MessageSquare',
      description: 'Send us your project details'
    },
    {
      id: 'consultation',
      label: 'Book Consultation',
      icon: 'Calendar',
      description: 'Schedule expert guidance'
    },
    {
      id: 'samples',
      label: 'Request Samples',
      icon: 'Package',
      description: 'Get free material samples'
    },
    {
      id: 'info',
      label: 'Contact Info',
      icon: 'MapPin',
      description: 'Find our locations'
    }
  ];

  const heroStats = [
    {
      icon: 'Users',
      value: '10,000+',
      label: 'Happy Customers',
      color: 'primary'
    },
    {
      icon: 'Clock',
      value: '24 Hours',
      label: 'Response Time',
      color: 'accent'
    },
    {
      icon: 'Award',
      value: '15+ Years',
      label: 'Industry Experience',
      color: 'success'
    },
    {
      icon: 'MapPin',
      value: '50+ Cities',
      label: 'Service Locations',
      color: 'warning'
    }
  ];

  const supportFeatures = [
    {
      icon: 'Headphones',
      title: 'Expert Support',
      description: 'Get guidance from certified flooring specialists with years of industry experience.'
    },
    {
      icon: 'Truck',
      title: 'Free Consultation',
      description: 'Complimentary design consultation and project assessment at your location.'
    },
    {
      icon: 'Shield',
      title: 'Quality Guarantee',
      description: 'All our products come with comprehensive warranty and quality assurance.'
    },
    {
      icon: 'Zap',
      title: 'Quick Response',
      description: 'Fast turnaround times for quotes, samples, and project implementation.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact & Consultation - Simachi Designs | Premium Flooring Solutions</title>
        <meta 
          name="description" 
          content="Get in touch with Simachi Designs for expert flooring consultation, free samples, and personalized project guidance. Contact our specialists today." 
        />
        <meta name="keywords" content="flooring consultation, contact simachi designs, free samples, expert guidance, premium flooring" />
      </Helmet>
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-background via-muted/30 to-primary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Sparkles" size={16} />
              <span>Expert Guidance Available</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6">
              Let's Create Your
              <span className="block text-primary font-accent">Perfect Space</span>
            </h1>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              Connect with our flooring experts for personalized consultation, free samples, and comprehensive project support. Your dream space is just a conversation away.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                variant="default"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="bg-primary hover:bg-primary/90"
              >
                <a href="tel:+919876543210" className="block">
                  Call Now: +91 98765 43210
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                onClick={() => setActiveTab('consultation')}
              >
                Schedule Consultation
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {heroStats?.map((stat, index) => (
                <div key={index} className="text-center p-6 bg-surface rounded-xl shadow-brand">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                    stat?.color === 'primary' ? 'bg-primary/10' :
                    stat?.color === 'accent' ? 'bg-accent/10' :
                    stat?.color === 'success'? 'bg-success/10' : 'bg-warning/10'
                  }`}>
                    <Icon 
                      name={stat?.icon} 
                      size={24} 
                      className={
                        stat?.color === 'primary' ? 'text-primary' :
                        stat?.color === 'accent' ? 'text-accent' :
                        stat?.color === 'success'? 'text-success' : 'text-warning'
                      } 
                    />
                  </div>
                  <div className="text-2xl font-bold text-text-primary mb-1">
                    {stat?.value}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {stat?.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Navigation Tabs */}
      <section className="py-8 bg-surface border-b border-border sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-2">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-white shadow-brand'
                    : 'bg-muted text-text-primary hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon name={tab?.icon} size={18} />
                <div className="text-left">
                  <div>{tab?.label}</div>
                  <div className={`text-xs ${
                    activeTab === tab?.id ? 'text-white/80' : 'text-text-secondary'
                  }`}>
                    {tab?.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {activeTab === 'contact' && <ContactForm />}
          {activeTab === 'consultation' && <ConsultationBooking />}
          {activeTab === 'samples' && <SampleRequest />}
          {activeTab === 'info' && <ContactInfo />}
        </div>
      </section>
      {/* Support Features */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text-primary mb-4">
              Why Choose Simachi Support?
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Experience unmatched customer service and expert guidance throughout your flooring journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {supportFeatures?.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-surface rounded-xl shadow-brand hover:shadow-brand-lg transition-shadow duration-300">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Icon name={feature?.icon} size={28} className="text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-3">
                  {feature?.title}
                </h3>
                <p className="text-text-secondary">
                  {feature?.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-conversion-accent">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of satisfied customers who have chosen Simachi Designs for their premium flooring needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              iconName="MessageSquare"
              iconPosition="left"
              onClick={() => setActiveTab('contact')}
              className="bg-white text-primary hover:bg-white/90"
            >
              Start Your Project
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Download"
              iconPosition="left"
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              Download Catalog
            </Button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-secondary text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-conversion-accent rounded-lg flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M3 21L12 2L21 21H3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 18H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xl font-accent font-semibold">Simachi</span>
                  <span className="block text-sm -mt-1">Designs</span>
                </div>
              </div>
              <p className="text-white/80 mb-4">
                Designing Tomorrow's Foundations Today. Premium flooring solutions that transform spaces and create lasting impressions.
              </p>
              <div className="flex space-x-4">
                <Icon name="Facebook" size={20} className="text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Icon name="Instagram" size={20} className="text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Icon name="Linkedin" size={20} className="text-white/60 hover:text-white cursor-pointer transition-colors" />
                <Icon name="Youtube" size={20} className="text-white/60 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-white/80">
                <li><a href="/homepage" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="/product-catalog" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="/project-showcase" className="hover:text-white transition-colors">Projects</a></li>
                <li><a href="/about-us" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="/trade-portal" className="hover:text-white transition-colors">Trade Portal</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <div className="space-y-3 text-white/80">
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>hello@simachidesigns.com</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Icon name="MapPin" size={16} className="mt-0.5" />
                  <span>123 Design District, Mumbai, Maharashtra 400050</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/60">
            <p>&copy; {new Date()?.getFullYear()} Simachi Designs. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactConsultation;