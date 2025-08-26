import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SustainabilityCommitment = () => {
  const sustainabilityMetrics = [
    {
      value: "100%",
      label: "Renewable Energy",
      description: "Manufacturing powered by clean energy",
      icon: "Zap"
    },
    {
      value: "75%",
      label: "Waste Reduction",
      description: "Achieved through circular economy practices",
      icon: "Recycle"
    },
    {
      value: "50%",
      label: "Carbon Footprint",
      description: "Reduction since 2020 baseline",
      icon: "Leaf"
    },
    {
      value: "Zero",
      label: "Landfill Waste",
      description: "All production waste recycled or reused",
      icon: "TreePine"
    }
  ];

  const initiatives = [
    {
      title: "Carbon Neutral Manufacturing",
      description: "Achieved carbon neutrality in our manufacturing processes through renewable energy adoption and carbon offset programs.",
      image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      impact: "Eliminated 2,500 tons CO2 annually",
      icon: "Leaf"
    },
    {
      title: "Circular Economy Practices",
      description: "Implementing closed-loop manufacturing where waste materials are recycled back into production processes.",
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      impact: "95% material recovery rate",
      icon: "Recycle"
    },
    {
      title: "Sustainable Material Sourcing",
      description: "Partnering with certified suppliers who share our commitment to environmental responsibility and ethical practices.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      impact: "100% certified sustainable materials",
      icon: "TreePine"
    },
    {
      title: "Water Conservation",
      description: "Advanced water recycling systems and efficient processes that minimize water usage in manufacturing.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      impact: "60% reduction in water usage",
      icon: "Droplets"
    }
  ];

  const certifications = [
    {
      name: "LEED Certified",
      description: "Leadership in Energy and Environmental Design",
      level: "Platinum",
      year: "2023"
    },
    {
      name: "BREEAM Excellent",
      description: "Building Research Establishment Environmental Assessment",
      level: "Excellent",
      year: "2023"
    },
    {
      name: "GRIHA 5 Star",
      description: "Green Rating for Integrated Habitat Assessment",
      level: "5 Star",
      year: "2022"
    },
    {
      name: "Carbon Trust",
      description: "Carbon Footprint Certification",
      level: "Standard",
      year: "2024"
    }
  ];

  const futureGoals = [
    {
      year: "2025",
      goal: "Net Positive Impact",
      description: "Achieve net positive environmental impact through regenerative practices"
    },
    {
      year: "2027",
      goal: "100% Circular",
      description: "Complete transition to circular economy model with zero waste"
    },
    {
      year: "2030",
      goal: "Climate Positive",
      description: "Remove more carbon from atmosphere than we produce"
    }
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-success/10 rounded-full text-success text-sm font-medium mb-6">
            <Icon name="Leaf" size={16} className="mr-2" />
            Sustainability Commitment
          </div>
          <h2 className="text-3xl lg:text-4xl font-accent font-bold text-text-primary mb-6">
            Building a Sustainable Future
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our commitment to environmental stewardship goes beyond compliance—we're pioneering 
            sustainable practices that protect our planet for future generations.
          </p>
        </div>

        {/* Sustainability Metrics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {sustainabilityMetrics?.map((metric, index) => (
            <div key={index} className="bg-surface rounded-xl p-8 shadow-brand border border-border text-center hover-lift">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={metric?.icon} size={24} className="text-success" />
              </div>
              <div className="text-3xl font-bold text-success mb-2">{metric?.value}</div>
              <div className="text-lg font-semibold text-text-primary mb-2">{metric?.label}</div>
              <div className="text-sm text-text-secondary">{metric?.description}</div>
            </div>
          ))}
        </div>

        {/* Sustainability Initiatives */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-12 text-center">Our Green Initiatives</h3>
          <div className="grid lg:grid-cols-2 gap-8">
            {initiatives?.map((initiative, index) => (
              <div key={index} className="bg-surface rounded-xl overflow-hidden shadow-brand border border-border hover-lift">
                <div className="relative h-48">
                  <Image
                    src={initiative?.image}
                    alt={initiative?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-success/90 rounded-full flex items-center justify-center">
                    <Icon name={initiative?.icon} size={20} className="text-white" />
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-semibold text-text-primary mb-3">{initiative?.title}</h4>
                  <p className="text-text-secondary mb-4 leading-relaxed">{initiative?.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-success">{initiative?.impact}</div>
                    <Icon name="ArrowRight" size={16} className="text-text-secondary" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Environmental Certifications */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">Environmental Certifications</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications?.map((cert, index) => (
              <div key={index} className="bg-surface rounded-xl p-6 shadow-brand border border-border text-center hover-lift">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Award" size={24} className="text-success" />
                </div>
                <h4 className="font-semibold text-text-primary mb-2">{cert?.name}</h4>
                <p className="text-sm text-text-secondary mb-3">{cert?.description}</p>
                <div className="text-xs text-success font-medium mb-1">{cert?.level}</div>
                <div className="text-xs text-text-secondary">Certified {cert?.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Goals Timeline */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-12 text-center">Our 2030 Roadmap</h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-success to-primary hidden lg:block"></div>
            
            <div className="space-y-12">
              {futureGoals?.map((goal, index) => (
                <div key={index} className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}>
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-success rounded-full border-4 border-surface shadow-brand hidden lg:block z-10"></div>
                  
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                    <div className="bg-surface rounded-xl p-8 shadow-brand border border-border">
                      <div className="text-success font-bold text-2xl mb-2">{goal?.year}</div>
                      <h4 className="text-xl font-semibold text-text-primary mb-4">{goal?.goal}</h4>
                      <p className="text-text-secondary">{goal?.description}</p>
                    </div>
                  </div>
                  
                  {/* Visual Element */}
                  <div className="flex-1 flex justify-center">
                    <div className="w-24 h-24 bg-gradient-to-br from-success to-primary rounded-full flex items-center justify-center shadow-brand">
                      <Icon name="Target" size={32} className="text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sustainability Report CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-success to-accent rounded-2xl p-8 lg:p-12 text-white">
            <Icon name="FileText" size={48} className="mx-auto mb-6 opacity-80" />
            <h3 className="text-2xl lg:text-3xl font-accent font-bold mb-4">
              Transparency in Action
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Download our comprehensive sustainability report to learn more about our environmental 
              initiatives, progress metrics, and future commitments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                iconName="Download"
                iconPosition="left"
                className="bg-white text-success hover:bg-white/90"
              >
                Download Report 2024
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="ExternalLink"
                iconPosition="left"
                className="border-white text-white hover:bg-white/10"
              >
                View Online Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilityCommitment;