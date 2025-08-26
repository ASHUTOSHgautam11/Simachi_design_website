import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ResourcesSection = () => {
  const [activeCategory, setActiveCategory] = useState('technical');

  const resourceCategories = [
    {
      id: 'technical',
      name: 'Technical Specs',
      icon: 'FileText',
      count: 150
    },
    {
      id: 'cad',
      name: 'CAD Files',
      icon: 'Box',
      count: 85
    },
    {
      id: 'installation',
      name: 'Installation Guides',
      icon: 'Tool',
      count: 45
    },
    {
      id: 'compliance',
      name: 'Compliance Docs',
      icon: 'Shield',
      count: 32
    }
  ];

  const resources = {
    technical: [
      {
        id: 1,
        title: "Carpet Tile Technical Specifications",
        description: "Comprehensive technical data sheets including pile weight, backing materials, and performance ratings",
        fileType: "PDF",
        fileSize: "2.4 MB",
        downloads: 1250,
        updated: "2024-08-20"
      },
      {
        id: 2,
        title: "Acoustic Performance Data",
        description: "Sound absorption coefficients and impact noise reduction ratings for all product lines",
        fileType: "PDF",
        fileSize: "1.8 MB",
        downloads: 890,
        updated: "2024-08-18"
      },
      {
        id: 3,
        title: "Fire Safety Certifications",
        description: "Complete fire safety test results and certifications for commercial applications",
        fileType: "PDF",
        fileSize: "3.2 MB",
        downloads: 675,
        updated: "2024-08-15"
      }
    ],
    cad: [
      {
        id: 4,
        title: "AutoCAD Block Library",
        description: "Complete library of carpet tile patterns and installation layouts in DWG format",
        fileType: "DWG",
        fileSize: "15.6 MB",
        downloads: 2100,
        updated: "2024-08-22"
      },
      {
        id: 5,
        title: "Revit Family Files",
        description: "BIM-ready Revit families for all Simachi carpet tile collections",
        fileType: "RFA",
        fileSize: "8.9 MB",
        downloads: 1580,
        updated: "2024-08-19"
      },
      {
        id: 6,
        title: "SketchUp Components",
        description: "3D components for visualization and space planning in SketchUp",
        fileType: "SKP",
        fileSize: "12.3 MB",
        downloads: 945,
        updated: "2024-08-16"
      }
    ],
    installation: [
      {
        id: 7,
        title: "Professional Installation Manual",
        description: "Step-by-step installation procedures for commercial and residential applications",
        fileType: "PDF",
        fileSize: "4.7 MB",
        downloads: 3200,
        updated: "2024-08-21"
      },
      {
        id: 8,
        title: "Subfloor Preparation Guide",
        description: "Comprehensive guide for proper subfloor preparation and moisture testing",
        fileType: "PDF",
        fileSize: "2.1 MB",
        downloads: 1890,
        updated: "2024-08-17"
      },
      {
        id: 9,
        title: "Maintenance Best Practices",
        description: "Professional maintenance schedules and cleaning procedures for longevity",
        fileType: "PDF",
        fileSize: "1.9 MB",
        downloads: 1456,
        updated: "2024-08-14"
      }
    ],
    compliance: [
      {
        id: 10,
        title: "LEED Credit Documentation",
        description: "Complete documentation for LEED points and sustainable building certifications",
        fileType: "PDF",
        fileSize: "3.8 MB",
        downloads: 780,
        updated: "2024-08-23"
      },
      {
        id: 11,
        title: "Building Code Compliance",
        description: "Compliance documentation for major building codes and standards",
        fileType: "PDF",
        fileSize: "2.9 MB",
        downloads: 650,
        updated: "2024-08-20"
      },
      {
        id: 12,
        title: "Indoor Air Quality Certificates",
        description: "VOC emissions testing and indoor air quality certifications",
        fileType: "PDF",
        fileSize: "1.6 MB",
        downloads: 520,
        updated: "2024-08-18"
      }
    ]
  };

  const currentResources = resources?.[activeCategory] || [];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Professional Resource Library
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Access comprehensive technical documentation, CAD files, and professional resources to support your projects from concept to completion
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {resourceCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category?.id
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-surface text-text-primary hover:bg-primary/10 border border-border'
              }`}
            >
              <Icon name={category?.icon} size={20} />
              <span>{category?.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeCategory === category?.id
                  ? 'bg-white/20 text-white' :'bg-primary/10 text-primary'
              }`}>
                {category?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentResources?.map((resource) => (
            <div key={resource?.id} className="bg-surface rounded-xl shadow-brand border border-border p-6 hover:shadow-brand-lg transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name="FileText" size={20} className="text-primary" />
                  </div>
                  <div className="text-xs text-text-secondary">
                    {resource?.fileType} • {resource?.fileSize}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={16}
                  className="text-primary hover:bg-primary/10"
                >
                  Download
                </Button>
              </div>

              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {resource?.title}
              </h3>
              <p className="text-text-secondary text-sm mb-4 line-clamp-3">
                {resource?.description}
              </p>

              <div className="flex items-center justify-between text-xs text-text-secondary">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                    <Icon name="Download" size={14} />
                    <span>{resource?.downloads?.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={14} />
                    <span>Updated {resource?.updated}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              Need Something Specific?
            </h3>
            <p className="text-text-secondary">
              Can't find what you're looking for? Our technical team is here to help
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="MessageCircle" size={24} className="text-primary" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Live Chat Support</h4>
              <p className="text-sm text-text-secondary mb-4">
                Get instant help from our technical specialists
              </p>
              <Button variant="outline" size="sm">
                Start Chat
              </Button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Phone" size={24} className="text-accent" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Technical Hotline</h4>
              <p className="text-sm text-text-secondary mb-4">
                Speak directly with our engineering team
              </p>
              <Button variant="outline" size="sm">
                Call Now
              </Button>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-conversion-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Mail" size={24} className="text-conversion-accent" />
              </div>
              <h4 className="font-semibold text-text-primary mb-2">Custom Requests</h4>
              <p className="text-sm text-text-secondary mb-4">
                Request custom specifications or documentation
              </p>
              <Button variant="outline" size="sm">
                Send Request
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;