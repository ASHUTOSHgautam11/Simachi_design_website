import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CaseStudiesSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedStudy, setSelectedStudy] = useState(null);

  const filterOptions = [
    { id: 'all', name: 'All Projects', count: 24 },
    { id: 'commercial', name: 'Commercial', count: 12 },
    { id: 'hospitality', name: 'Hospitality', count: 6 },
    { id: 'residential', name: 'Residential', count: 4 },
    { id: 'institutional', name: 'Institutional', count: 2 }
  ];

  const caseStudies = [
    {
      id: 1,
      title: "Corporate Headquarters Transformation",
      category: "commercial",
      client: "TechCorp Solutions",
      location: "Mumbai, Maharashtra",
      area: "15,000 sq ft",
      budget: "₹12-15 Lakhs",
      duration: "6 weeks",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "The client needed a modern, professional flooring solution that could handle high foot traffic while maintaining aesthetic appeal across multiple floors of their new headquarters.",
      solution: "We implemented our premium commercial carpet tile collection with custom pattern layouts, incorporating the company's brand colors through strategic tile placement.",
      results: [
        "40% reduction in maintenance costs",
        "Improved acoustic performance",
        "Enhanced employee satisfaction scores",
        "LEED Gold certification achieved"
      ],
      products: ["Commercial Pro Series", "Acoustic Plus Collection"],
      architect: "Design Studio Mumbai",
      contractor: "Premium Interiors Ltd"
    },
    {
      id: 2,
      title: "Luxury Hotel Lobby Renovation",
      category: "hospitality",
      client: "Grand Palace Hotel",
      location: "Goa",
      area: "3,500 sq ft",
      budget: "₹8-10 Lakhs",
      duration: "4 weeks",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "Creating an elegant, luxurious atmosphere while ensuring durability for high-traffic hospitality environment with 24/7 operations.",
      solution: "Custom-designed carpet tiles with intricate patterns reflecting local Goan heritage, combined with high-performance backing for commercial durability.",
      results: [
        "Increased guest satisfaction ratings",
        "Zero maintenance issues in first year",
        "Featured in hospitality design magazine",
        "20% increase in lobby dwell time"
      ],
      products: ["Heritage Collection", "Luxury Hospitality Series"],
      architect: "Coastal Design Associates",
      contractor: "Hospitality Specialists Goa"
    },
    {
      id: 3,
      title: "Modern Residential Complex",
      category: "residential",
      client: "Skyline Residences",
      location: "Bangalore, Karnataka",
      area: "25,000 sq ft",
      budget: "₹18-22 Lakhs",
      duration: "8 weeks",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "Providing consistent, high-quality flooring across 50 residential units while maintaining cost-effectiveness and design flexibility.",
      solution: "Modular carpet tile system allowing for easy replacement and customization per unit, with bulk pricing advantages for the developer.",
      results: [
        "100% customer satisfaction",
        "Faster unit turnover between tenants",
        "Reduced installation time by 60%",
        "Lower long-term maintenance costs"
      ],
      products: ["Residential Comfort Series", "Easy-Replace System"],
      architect: "Urban Living Designs",
      contractor: "Residential Solutions Bangalore"
    },
    {
      id: 4,
      title: "Educational Institution Upgrade",
      category: "institutional",
      client: "International School of Excellence",
      location: "Delhi NCR",
      area: "12,000 sq ft",
      budget: "₹9-12 Lakhs",
      duration: "5 weeks",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "Creating a conducive learning environment with noise reduction, safety features, and durability for high student traffic.",
      solution: "Acoustic carpet tiles with anti-microbial treatment and enhanced safety features, designed in vibrant colors to stimulate learning.",
      results: [
        "30% improvement in classroom acoustics",
        "Enhanced student focus and performance",
        "Easy maintenance for janitorial staff",
        "Compliance with educational safety standards"
      ],
      products: ["Education Pro Series", "Acoustic Learning Collection"],
      architect: "Educational Environments Ltd",
      contractor: "School Infrastructure Solutions"
    },
    {
      id: 5,
      title: "Healthcare Facility Flooring",
      category: "institutional",
      client: "Metro General Hospital",
      location: "Chennai, Tamil Nadu",
      area: "8,000 sq ft",
      budget: "₹10-13 Lakhs",
      duration: "3 weeks",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "Meeting strict healthcare standards for hygiene, durability, and patient comfort while maintaining aesthetic appeal.",
      solution: "Anti-microbial carpet tiles with seamless installation and easy cleaning protocols, designed for healthcare environments.",
      results: [
        "100% compliance with healthcare standards",
        "Improved patient comfort scores",
        "Reduced cleaning time by 25%",
        "Zero infection-related flooring issues"
      ],
      products: ["Healthcare Pro Series", "Anti-Microbial Collection"],
      architect: "Healthcare Design Specialists",
      contractor: "Medical Facility Solutions"
    },
    {
      id: 6,
      title: "Retail Showroom Makeover",
      category: "commercial",
      client: "Fashion Forward Stores",
      location: "Pune, Maharashtra",
      area: "4,200 sq ft",
      budget: "₹6-8 Lakhs",
      duration: "3 weeks",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      challenge: "Creating an upscale retail environment that enhances product display while handling constant foot traffic and frequent layout changes.",
      solution: "Modular carpet tile system with premium aesthetics and easy reconfiguration capabilities for seasonal store layouts.",
      results: [
        "25% increase in customer dwell time",
        "Enhanced product presentation",
        "Flexible layout modifications",
        "Improved brand perception"
      ],
      products: ["Retail Excellence Series", "Modular Display Collection"],
      architect: "Retail Design Studio",
      contractor: "Commercial Interiors Pune"
    }
  ];

  const filteredStudies = activeFilter === 'all' 
    ? caseStudies 
    : caseStudies?.filter(study => study?.category === activeFilter);

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Project Case Studies
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Explore our portfolio of successful installations across various sectors, showcasing innovative solutions and exceptional results
          </p>
        </div>

        {/* Filter Options */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterOptions?.map((filter) => (
            <button
              key={filter?.id}
              onClick={() => setActiveFilter(filter?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeFilter === filter?.id
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-surface text-text-primary hover:bg-primary/10 border border-border'
              }`}
            >
              <span>{filter?.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                activeFilter === filter?.id
                  ? 'bg-white/20 text-white' :'bg-primary/10 text-primary'
              }`}>
                {filter?.count}
              </span>
            </button>
          ))}
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStudies?.map((study) => (
            <div key={study?.id} className="bg-surface rounded-xl shadow-brand border border-border overflow-hidden hover:shadow-brand-lg transition-all duration-200 hover-lift">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={study?.image}
                  alt={study?.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-white text-xs font-medium rounded-full capitalize">
                    {study?.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-2">
                  {study?.title}
                </h3>
                <p className="text-text-secondary text-sm mb-4">
                  {study?.client} • {study?.location}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
                  <div>
                    <span className="text-text-secondary">Area:</span>
                    <div className="font-medium text-text-primary">{study?.area}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Budget:</span>
                    <div className="font-medium text-text-primary">{study?.budget}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-text-secondary">
                    Duration: {study?.duration}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Eye"
                    iconPosition="left"
                    iconSize={14}
                    onClick={() => setSelectedStudy(study)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Modal */}
        {selectedStudy && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-surface rounded-2xl shadow-brand-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-surface border-b border-border p-6 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-text-primary">
                  {selectedStudy?.title}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => setSelectedStudy(null)}
                />
              </div>

              <div className="p-6">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <Image
                      src={selectedStudy?.image}
                      alt={selectedStudy?.title}
                      className="w-full h-64 object-cover rounded-lg mb-6"
                    />
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-muted/30 rounded-lg p-4">
                        <div className="text-sm text-text-secondary mb-1">Client</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.client}</div>
                      </div>
                      <div className="bg-muted/30 rounded-lg p-4">
                        <div className="text-sm text-text-secondary mb-1">Location</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.location}</div>
                      </div>
                      <div className="bg-muted/30 rounded-lg p-4">
                        <div className="text-sm text-text-secondary mb-1">Area</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.area}</div>
                      </div>
                      <div className="bg-muted/30 rounded-lg p-4">
                        <div className="text-sm text-text-secondary mb-1">Budget</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.budget}</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-text-primary mb-3">Challenge</h4>
                      <p className="text-text-secondary">{selectedStudy?.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-text-primary mb-3">Solution</h4>
                      <p className="text-text-secondary">{selectedStudy?.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-text-primary mb-3">Results</h4>
                      <ul className="space-y-2">
                        {selectedStudy?.results?.map((result, index) => (
                          <li key={index} className="flex items-center space-x-2">
                            <Icon name="Check" size={16} className="text-success" />
                            <span className="text-text-secondary">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-text-primary mb-3">Products Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedStudy?.products?.map((product, index) => (
                          <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                            {product}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-text-secondary mb-1">Architect</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.architect}</div>
                      </div>
                      <div>
                        <div className="text-sm text-text-secondary mb-1">Contractor</div>
                        <div className="font-medium text-text-primary">{selectedStudy?.contractor}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-border flex justify-center">
                  <Button
                    variant="default"
                    iconName="Download"
                    iconPosition="left"
                    className="bg-primary hover:bg-primary/90"
                  >
                    Download Full Case Study PDF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-text-primary mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            Let our team of experts help you create a successful flooring solution for your next project. Get personalized recommendations and professional support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="default"
              size="lg"
              iconName="MessageCircle"
              iconPosition="left"
              className="bg-primary hover:bg-primary/90"
            >
              Discuss Your Project
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Calendar"
              iconPosition="left"
            >
              Schedule Consultation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;