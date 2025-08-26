import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const AwardsRecognition = () => {
  const [activeCategory, setActiveCategory] = useState('industry');

  const awardCategories = [
    { id: 'industry', name: 'Industry Excellence', icon: 'Award' },
    { id: 'sustainability', name: 'Sustainability', icon: 'Leaf' },
    { id: 'innovation', name: 'Innovation', icon: 'Lightbulb' },
    { id: 'business', name: 'Business Leadership', icon: 'TrendingUp' }
  ];

  const awards = {
    industry: [
      {
        id: 1,
        title: "Flooring Manufacturer of the Year 2024",
        organization: "Indian Flooring Association",
        year: "2024",
        description: "Recognized for outstanding quality, innovation, and market leadership in the flooring industry.",
        image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Highest honor in Indian flooring industry",
        category: "Gold"
      },
      {
        id: 2,
        title: "Excellence in Commercial Flooring",
        organization: "Asia Pacific Design Awards",
        year: "2023",
        description: "Awarded for exceptional commercial flooring solutions and project execution across hospitality sector.",
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Regional recognition for commercial excellence",
        category: "Platinum"
      },
      {
        id: 3,
        title: "Quality Excellence Award",
        organization: "Bureau of Indian Standards",
        year: "2023",
        description: "Recognized for maintaining highest quality standards and achieving zero-defect manufacturing.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Government recognition for quality standards",
        category: "Gold"
      }
    ],
    sustainability: [
      {
        id: 4,
        title: "Green Manufacturing Champion 2024",
        organization: "Confederation of Indian Industry",
        year: "2024",
        description: "Honored for achieving carbon neutrality and implementing circular economy practices in manufacturing.",
        image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "National recognition for environmental leadership",
        category: "Platinum"
      },
      {
        id: 5,
        title: "Sustainable Business Award",
        organization: "UN Global Compact India",
        year: "2023",
        description: "Recognized for outstanding contribution to sustainable development goals and environmental stewardship.",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "International recognition for sustainability",
        category: "Gold"
      },
      {
        id: 6,
        title: "Water Conservation Excellence",
        organization: "Federation of Indian Chambers of Commerce",
        year: "2022",
        description: "Awarded for innovative water recycling systems and 60% reduction in water consumption.",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Industry leadership in water conservation",
        category: "Silver"
      }
    ],
    innovation: [
      {
        id: 7,
        title: "Innovation in Flooring Technology",
        organization: "India Innovation Index",
        year: "2024",
        description: "Recognized for breakthrough innovations in sustainable flooring materials and manufacturing processes.",
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "National recognition for technological innovation",
        category: "Platinum"
      },
      {
        id: 8,
        title: "Digital Transformation Award",
        organization: "Technology Innovation Council",
        year: "2023",
        description: "Honored for implementing AI-powered design tools and digital customer experience platforms.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Recognition for digital innovation leadership",
        category: "Gold"
      }
    ],
    business: [
      {
        id: 9,
        title: "Entrepreneur of the Year 2023",
        organization: "Economic Times Business Awards",
        year: "2023",
        description: "Rajesh Simachi honored for visionary leadership and transforming the flooring industry landscape.",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Prestigious national business recognition",
        category: "Gold"
      },
      {
        id: 10,
        title: "Export Excellence Award",
        organization: "Export-Import Bank of India",
        year: "2022",
        description: "Recognized for outstanding export performance and expanding Indian flooring solutions globally.",
        image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        significance: "Government recognition for export achievements",
        category: "Silver"
      }
    ]
  };

  const mediaFeatures = [
    {
      publication: "Architectural Digest India",
      title: "Simachi Designs: Pioneering Sustainable Flooring Solutions",
      date: "March 2024",
      type: "Cover Story",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      publication: "Business Today",
      title: "The Green Revolution in Manufacturing",
      date: "January 2024",
      type: "Feature Article",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      publication: "Forbes India",
      title: "Building Tomorrow\'s Foundations Today",
      date: "November 2023",
      type: "Industry Spotlight",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      publication: "Economic Times",
      title: "Digital Transformation in Traditional Industries",
      date: "September 2023",
      type: "Business Feature",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ];

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Platinum': return 'text-purple-600 bg-purple-50';
      case 'Gold': return 'text-yellow-600 bg-yellow-50';
      case 'Silver': return 'text-gray-600 bg-gray-50';
      default: return 'text-primary bg-primary/10';
    }
  };

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-warning/10 rounded-full text-warning text-sm font-medium mb-6">
            <Icon name="Trophy" size={16} className="mr-2" />
            Awards & Recognition
          </div>
          <h2 className="text-3xl lg:text-4xl font-accent font-bold text-text-primary mb-6">
            Excellence Recognized Globally
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our commitment to quality, innovation, and sustainability has earned recognition from 
            leading industry bodies, government organizations, and international institutions.
          </p>
        </div>

        {/* Award Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {awardCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category?.id
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} className="mr-2" />
              {category?.name}
            </button>
          ))}
        </div>

        {/* Awards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {awards?.[activeCategory]?.map((award) => (
            <div key={award?.id} className="bg-card rounded-xl overflow-hidden shadow-brand border border-border hover-lift">
              <div className="relative h-48">
                <Image
                  src={award?.image}
                  alt={award?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(award?.category)}`}>
                    {award?.category}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur-sm rounded-lg px-3 py-1">
                  <span className="text-sm font-medium text-text-primary">{award?.year}</span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-2 line-clamp-2">
                  {award?.title}
                </h3>
                <p className="text-primary text-sm font-medium mb-3">{award?.organization}</p>
                <p className="text-text-secondary text-sm mb-4 leading-relaxed line-clamp-3">
                  {award?.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{award?.significance}</span>
                  <Icon name="ExternalLink" size={14} className="text-text-secondary" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Media Coverage */}
        <div className="mb-20">
          <h3 className="text-2xl font-semibold text-text-primary mb-8 text-center">Media Coverage</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaFeatures?.map((feature, index) => (
              <div key={index} className="bg-card rounded-xl overflow-hidden shadow-brand border border-border hover-lift">
                <div className="relative h-32">
                  <Image
                    src={feature?.image}
                    alt={feature?.publication}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-surface/90 backdrop-blur-sm rounded px-2 py-1">
                    <span className="text-xs font-medium text-text-primary">{feature?.type}</span>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-text-primary mb-2 text-sm line-clamp-2">
                    {feature?.title}
                  </h4>
                  <p className="text-primary text-xs font-medium mb-2">{feature?.publication}</p>
                  <p className="text-text-secondary text-xs">{feature?.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recognition Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {[
            { number: "25+", label: "Industry Awards", icon: "Award" },
            { number: "15+", label: "Certifications", icon: "Shield" },
            { number: "50+", label: "Media Features", icon: "Newspaper" },
            { number: "10+", label: "Years Recognition", icon: "Calendar" }
          ]?.map((stat, index) => (
            <div key={index} className="text-center bg-card rounded-xl p-8 shadow-brand border border-border">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={24} className="text-warning" />
              </div>
              <div className="text-3xl font-bold text-warning mb-2">{stat?.number}</div>
              <div className="text-text-secondary font-medium">{stat?.label}</div>
            </div>
          ))}
        </div>

        {/* Recognition Timeline */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-warning to-primary rounded-2xl p-8 lg:p-12 text-white">
            <Icon name="Trophy" size={48} className="mx-auto mb-6 opacity-80" />
            <h3 className="text-2xl lg:text-3xl font-accent font-bold mb-4">
              Excellence is Our Standard
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              These recognitions reflect our unwavering commitment to quality, innovation, and sustainability. 
              They inspire us to continue setting new benchmarks in the flooring industry.
            </p>
            <div className="text-sm opacity-80">
              "Recognition is not the destination, but a milestone in our journey of continuous excellence."
              <div className="mt-2 font-medium">- Rajesh Simachi, Founder & CEO</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsRecognition;