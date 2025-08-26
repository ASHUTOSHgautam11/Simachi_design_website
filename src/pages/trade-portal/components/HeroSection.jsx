import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/5 pt-24 pb-16">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-primary">
                <Icon name="Building" size={20} />
                <span className="text-sm font-medium uppercase tracking-wider">Professional Portal</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-text-primary leading-tight">
                Empowering Design
                <span className="text-primary block">Professionals</span>
              </h1>
              <p className="text-lg text-text-secondary leading-relaxed">
                Access comprehensive resources, technical specifications, and professional tools designed specifically for architects and interior designers. Streamline your workflow with our dedicated trade portal.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                iconName="UserPlus"
                iconPosition="left"
                className="bg-primary hover:bg-primary/90"
              >
                Create Professional Account
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="LogIn"
                iconPosition="left"
              >
                Sign In to Portal
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-text-secondary">Active Professionals</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-text-secondary">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-text-secondary">Technical Support</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-surface rounded-2xl shadow-brand-lg p-8 border border-border">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-text-primary">Quick Access</h3>
                  <Icon name="Zap" size={24} className="text-conversion-accent" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-primary/5 rounded-lg">
                    <Icon name="FileText" size={20} className="text-primary" />
                    <span className="text-text-primary">Technical Specifications</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-accent/10 rounded-lg">
                    <Icon name="Download" size={20} className="text-accent" />
                    <span className="text-text-primary">CAD Files & Resources</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-conversion-accent/10 rounded-lg">
                    <Icon name="Calculator" size={20} className="text-conversion-accent" />
                    <span className="text-text-primary">Project Cost Calculator</span>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-success/10 rounded-lg">
                    <Icon name="Users" size={20} className="text-success" />
                    <span className="text-text-primary">Dedicated Support Team</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;