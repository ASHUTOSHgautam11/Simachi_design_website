import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const SustainabilitySection = () => {
  const [activeTab, setActiveTab] = useState('environmental');

  const sustainabilityTabs = [
    {
      id: 'environmental',
      name: 'Environmental',
      icon: 'Leaf',
      color: 'text-accent'
    },
    {
      id: 'social',
      name: 'Social Impact',
      icon: 'Users',
      color: 'text-primary'
    },
    {
      id: 'governance',
      name: 'Governance',
      icon: 'Shield',
      color: 'text-success'
    }
  ];

  const certifications = [
    {
      name: "GREENGUARD Gold",
      description: "Low chemical emissions for healthier indoor air",
      icon: "Award",
      verified: true
    },
    {
      name: "Cradle to Cradle",
      description: "Circular economy design principles",
      icon: "RotateCcw",
      verified: true
    },
    {
      name: "LEED Certified",
      description: "Contributes to green building certification",
      icon: "Building",
      verified: true
    },
    {
      name: "Carbon Neutral",
      description: "Net-zero carbon footprint manufacturing",
      icon: "Zap",
      verified: true
    }
  ];

  const environmentalFeatures = [
    {
      title: "100% Recyclable Materials",
      description: "All our carpet tiles can be fully recycled at end of life, supporting circular economy principles.",
      icon: "RotateCcw",
      stat: "100%",
      statLabel: "Recyclable"
    },
    {
      title: "Low VOC Emissions",
      description: "Minimal volatile organic compounds ensure healthier indoor air quality for occupants.",
      icon: "Wind",
      stat: "95%",
      statLabel: "Lower Emissions"
    },
    {
      title: "Renewable Energy Manufacturing",
      description: "Our production facilities are powered by renewable energy sources.",
      icon: "Sun",
      stat: "80%",
      statLabel: "Renewable Energy"
    },
    {
      title: "Water Conservation",
      description: "Advanced manufacturing processes reduce water usage by significant margins.",
      icon: "Droplets",
      stat: "60%",
      statLabel: "Water Saved"
    }
  ];

  const socialImpactFeatures = [
    {
      title: "Local Community Support",
      description: "We partner with local communities to create employment opportunities and skill development programs.",
      icon: "Heart",
      stat: "500+",
      statLabel: "Jobs Created"
    },
    {
      title: "Fair Trade Practices",
      description: "Ethical sourcing and fair wages throughout our supply chain ensure responsible business practices.",
      icon: "Handshake",
      stat: "100%",
      statLabel: "Fair Trade"
    },
    {
      title: "Education Initiatives",
      description: "Supporting educational programs in design and sustainability for the next generation.",
      icon: "GraduationCap",
      stat: "50+",
      statLabel: "Students Supported"
    },
    {
      title: "Health & Safety",
      description: "Maintaining the highest standards of workplace safety and employee wellbeing.",
      icon: "Shield",
      stat: "Zero",
      statLabel: "Incidents"
    }
  ];

  const governanceFeatures = [
    {
      title: "Transparent Reporting",
      description: "Regular sustainability reports with third-party verification ensure accountability.",
      icon: "FileText",
      stat: "Annual",
      statLabel: "Reports"
    },
    {
      title: "Ethical Leadership",
      description: "Board-level commitment to sustainability with clear governance structures.",
      icon: "Users",
      stat: "100%",
      statLabel: "Board Commitment"
    },
    {
      title: "Compliance Excellence",
      description: "Exceeding all regulatory requirements and industry standards for responsible business.",
      icon: "CheckCircle",
      stat: "Zero",
      statLabel: "Violations"
    },
    {
      title: "Stakeholder Engagement",
      description: "Regular dialogue with customers, suppliers, and communities to drive continuous improvement.",
      icon: "MessageCircle",
      stat: "Quarterly",
      statLabel: "Engagement"
    }
  ];

  const getActiveFeatures = () => {
    switch (activeTab) {
      case 'environmental':
        return environmentalFeatures;
      case 'social':
        return socialImpactFeatures;
      case 'governance':
        return governanceFeatures;
      default:
        return environmentalFeatures;
    }
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Leaf" size={16} />
            <span>Sustainability Commitment</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-accent font-bold text-text-primary mb-6">
            Building a
            <span className="block text-accent">Sustainable Future</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Our commitment to environmental responsibility, social impact, and ethical governance 
            drives every decision we make. Discover how we're creating positive change.
          </p>
        </div>

        {/* Certifications Banner */}
        <div className="bg-gradient-to-r from-accent/10 via-primary/10 to-success/10 rounded-2xl p-8 mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-text-primary mb-2">
              Certified Excellence
            </h3>
            <p className="text-text-secondary">
              Recognized by leading environmental and quality organizations
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-card rounded-lg p-6 text-center shadow-brand">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={24} className="text-accent" />
                </div>
                <h4 className="font-semibold text-text-primary mb-2">{cert?.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{cert?.description}</p>
                {cert?.verified && (
                  <div className="flex items-center justify-center space-x-1 text-success text-sm">
                    <Icon name="CheckCircle" size={14} />
                    <span>Verified</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability Tabs */}
        <div className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {sustainabilityTabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeTab === tab?.id
                    ? 'bg-primary text-white shadow-brand'
                    : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.name}</span>
              </button>
            ))}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {getActiveFeatures()?.map((feature, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-brand hover:shadow-brand-lg transition-all duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={feature?.icon} size={24} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-text-primary mb-2">
                      {feature?.title}
                    </h4>
                    <p className="text-text-secondary mb-4">
                      {feature?.description}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="text-2xl font-bold text-primary">
                        {feature?.stat}
                      </div>
                      <div className="text-sm text-text-secondary">
                        {feature?.statLabel}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sustainability Goals */}
        <div className="bg-gradient-to-br from-muted to-background rounded-2xl p-8 lg:p-12 mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-accent font-bold text-text-primary mb-6">
                Our 2030 Sustainability Goals
              </h3>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Target" size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">Carbon Neutral Operations</div>
                    <div className="text-sm text-text-secondary">Achieve net-zero emissions across all facilities</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Recycle" size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">100% Circular Products</div>
                    <div className="text-sm text-text-secondary">All products designed for complete recyclability</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Users" size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">Community Impact</div>
                    <div className="text-sm text-text-secondary">Support 1000+ local jobs and education programs</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center">
                    <Icon name="Droplets" size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">Water Positive</div>
                    <div className="text-sm text-text-secondary">Return more water to nature than we use</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative h-80 rounded-xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop"
                  alt="Sustainable manufacturing facility"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-lg font-semibold mb-1">Green Manufacturing</h4>
                  <p className="text-sm opacity-90">Our state-of-the-art sustainable facility</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-card rounded-2xl p-8 shadow-brand">
          <Icon name="Leaf" size={48} className="text-accent mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-text-primary mb-4">
            Join Our Sustainability Journey
          </h3>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Partner with us to create beautiful, sustainable spaces that benefit both your project 
            and the planet. Every choice makes a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              iconName="Download"
              iconPosition="left"
              className="bg-accent hover:bg-accent/90"
            >
              Download Sustainability Report
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="MessageCircle"
              iconPosition="left"
              onClick={() => window.location.href = '/contact-consultation'}
            >
              Discuss Sustainable Options
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;