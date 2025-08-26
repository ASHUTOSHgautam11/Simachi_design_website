import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ManufacturingExcellence = () => {
  const [activeProcess, setActiveProcess] = useState(0);

  const manufacturingProcesses = [
    {
      id: 1,
      title: "Raw Material Selection",
      description: "Premium materials sourced from certified sustainable suppliers worldwide, ensuring quality and environmental responsibility.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "100% sustainable material sourcing",
        "Quality certification for all raw materials",
        "Traceability from source to product",
        "Environmental impact assessment"
      ]
    },
    {
      id: 2,
      title: "Precision Manufacturing",
      description: "State-of-the-art machinery and skilled craftsmen work together to create flooring solutions with unmatched precision and consistency.",
      image: "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "Advanced CNC cutting technology",
        "Automated quality monitoring systems",
        "Skilled craftsman oversight",
        "Precision tolerance of ±0.1mm"
      ]
    },
    {
      id: 3,
      title: "Quality Control",
      description: "Rigorous multi-stage quality control ensures every tile meets our exacting standards before leaving our facility.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "15-point quality inspection process",
        "Durability stress testing",
        "Color consistency verification",
        "ISO 9001:2015 certified processes"
      ]
    },
    {
      id: 4,
      title: "Sustainable Packaging",
      description: "Eco-friendly packaging solutions that protect our products while minimizing environmental impact throughout the supply chain.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      details: [
        "100% recyclable packaging materials",
        "Minimal packaging design",
        "Carbon-neutral shipping options",
        "Biodegradable protective materials"
      ]
    }
  ];

  const qualityMetrics = [
    {
      metric: "99.8%",
      label: "Quality Pass Rate",
      icon: "CheckCircle",
      description: "Products meeting quality standards"
    },
    {
      metric: "0.02%",
      label: "Defect Rate",
      icon: "Shield",
      description: "Industry-leading quality control"
    },
    {
      metric: "24hrs",
      label: "Quality Response",
      icon: "Clock",
      description: "Issue resolution time"
    },
    {
      metric: "ISO 9001",
      label: "Certified",
      icon: "Award",
      description: "International quality standards"
    }
  ];

  const certifications = [
    {
      name: "ISO 9001:2015",
      description: "Quality Management Systems",
      icon: "Award",
      year: "2018"
    },
    {
      name: "ISO 14001:2015",
      description: "Environmental Management",
      icon: "Leaf",
      year: "2019"
    },
    {
      name: "OHSAS 18001",
      description: "Occupational Health & Safety",
      icon: "Shield",
      year: "2020"
    },
    {
      name: "Green Building Council",
      description: "Sustainable Building Materials",
      icon: "TreePine",
      year: "2021"
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6">
            <Icon name="Settings" size={16} className="mr-2" />
            Manufacturing Excellence
          </div>
          <h2 className="text-3xl lg:text-4xl font-accent font-bold text-text-primary mb-6">
            Craftsmanship Meets Technology
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our state-of-the-art manufacturing facility combines traditional craftsmanship with cutting-edge technology 
            to deliver flooring solutions of unparalleled quality and consistency.
          </p>
        </div>

        {/* Manufacturing Process */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">Our Manufacturing Process</h3>
          
          {/* Process Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {manufacturingProcesses?.map((process, index) => (
              <button
                key={process.id}
                onClick={() => setActiveProcess(index)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeProcess === index
                    ? 'bg-primary text-white shadow-brand'
                    : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {process.title}
              </button>
            ))}
          </div>

          {/* Active Process Details */}
          <div className="bg-card rounded-2xl p-8 lg:p-12 shadow-brand border border-border">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h4 className="text-2xl font-semibold text-text-primary mb-4">
                  {manufacturingProcesses?.[activeProcess]?.title}
                </h4>
                <p className="text-text-secondary mb-8 leading-relaxed">
                  {manufacturingProcesses?.[activeProcess]?.description}
                </p>
                
                <div className="space-y-4">
                  {manufacturingProcesses?.[activeProcess]?.details?.map((detail, index) => (
                    <div key={index} className="flex items-center">
                      <Icon name="CheckCircle" size={16} className="text-primary mr-3 flex-shrink-0" />
                      <span className="text-text-secondary">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <div className="rounded-xl overflow-hidden shadow-brand">
                  <Image
                    src={manufacturingProcesses?.[activeProcess]?.image}
                    alt={manufacturingProcesses?.[activeProcess]?.title}
                    className="w-full h-80 object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Metrics */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">Quality by Numbers</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {qualityMetrics?.map((metric, index) => (
              <div key={index} className="text-center bg-card rounded-xl p-8 shadow-brand border border-border hover-lift">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={metric?.icon} size={24} className="text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{metric?.metric}</div>
                <div className="text-lg font-semibold text-text-primary mb-2">{metric?.label}</div>
                <div className="text-sm text-text-secondary">{metric?.description}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">Industry Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-brand border border-border text-center hover-lift">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={cert?.icon} size={20} className="text-accent" />
                </div>
                <h4 className="font-semibold text-text-primary mb-2">{cert?.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{cert?.description}</p>
                <div className="text-xs text-primary font-medium">Certified {cert?.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Facility Tour CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-accent to-primary rounded-2xl p-8 lg:p-12 text-white">
            <Icon name="MapPin" size={48} className="mx-auto mb-6 opacity-80" />
            <h3 className="text-2xl lg:text-3xl font-accent font-bold mb-4">
              Experience Our Manufacturing Excellence
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Visit our state-of-the-art facility and witness firsthand how we create flooring solutions 
              that set industry standards for quality and innovation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90"
              >
                Schedule Facility Tour
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Download"
                iconPosition="left"
                className="border-white text-white hover:bg-white/10"
              >
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ManufacturingExcellence;