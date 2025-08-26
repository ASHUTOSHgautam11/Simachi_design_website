import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProjectShowcaseSection = () => {
  const [activeProject, setActiveProject] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const projects = [
    {
      id: 1,
      title: "Luxury Hotel Renovation",
      category: "Hospitality",
      location: "Mumbai, Maharashtra",
      area: "15,000 sq ft",
      duration: "6 weeks",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      client: "Grand Palace Hotel",
      challenge: "Transform outdated lobby and corridors while maintaining operations",
      solution: "Modular installation with premium hospitality-grade carpet tiles",
      results: ["40% increase in guest satisfaction", "Zero downtime during installation", "LEED Gold certification achieved"],
      products: ["Luxury Plank Elite", "Comfort Weave Pro"],
      testimonial: "Simachi Designs exceeded our expectations. The transformation is remarkable and our guests love the new ambiance.",
      clientRole: "General Manager"
    },
    {
      id: 2,
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Bangalore, Karnataka",
      area: "25,000 sq ft",
      duration: "8 weeks",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      client: "TechCorp Solutions",
      challenge: "Create a modern, productive workspace that reflects company values",
      solution: "Zoned flooring approach with different textures for various work areas",
      results: ["25% improvement in employee satisfaction", "Enhanced acoustic performance", "Reduced maintenance costs by 30%"],
      products: ["Executive Collection", "Urban Texture Pro"],
      testimonial: "The flooring solution has transformed our workspace culture. Employees are more engaged and productive.",
      clientRole: "Facilities Director"
    },
    {
      id: 3,
      title: "Residential Complex",
      category: "Residential",
      location: "Delhi, NCR",
      area: "8,500 sq ft",
      duration: "4 weeks",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      client: "Greenfield Residences",
      challenge: "Provide elegant, durable flooring for high-end residential units",
      solution: "Customized color palette with premium residential carpet tiles",
      results: ["100% resident satisfaction", "Faster unit sales", "Premium positioning achieved"],
      products: ["Comfort Weave", "Cozy Home Plus"],
      testimonial: "The quality and aesthetics are outstanding. Our residents are thrilled with their new homes.",
      clientRole: "Project Director"
    },
    {
      id: 4,
      title: "Healthcare Facility",
      category: "Healthcare",
      location: "Chennai, Tamil Nadu",
      area: "12,000 sq ft",
      duration: "5 weeks",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&h=600&fit=crop",
      client: "MedCare Hospital",
      challenge: "Install hygienic, slip-resistant flooring in active medical facility",
      solution: "Antimicrobial carpet tiles with seamless installation process",
      results: ["Zero infection incidents", "Improved patient comfort", "Staff satisfaction increased"],
      products: ["Healthcare Shield", "Medical Pro Series"],
      testimonial: "Safety and hygiene are paramount in healthcare. Simachi delivered exactly what we needed.",
      clientRole: "Chief Administrator"
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % projects?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, projects?.length]);

  const currentProject = projects?.[activeProject];

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Image" size={16} />
            <span>Project Showcase</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-accent font-bold text-text-primary mb-6">
            Transformations That
            <span className="block text-primary">Inspire Excellence</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover how we've helped leading organizations create exceptional spaces. 
            Each project tells a unique story of innovation, quality, and remarkable results.
          </p>
        </div>

        {/* Main Project Display */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Project Image */}
          <div className="relative">
            <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-brand-lg">
              <Image
                src={currentProject?.image}
                alt={currentProject?.title}
                className="w-full h-full object-cover"
              />
              
              {/* Category Badge */}
              <div className="absolute top-6 left-6 bg-primary text-white px-4 py-2 rounded-full text-sm font-medium">
                {currentProject?.category}
              </div>

              {/* Project Stats Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="opacity-80">Area</div>
                    <div className="font-semibold">{currentProject?.area}</div>
                  </div>
                  <div>
                    <div className="opacity-80">Duration</div>
                    <div className="font-semibold">{currentProject?.duration}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={() => {
                  setActiveProject((prev) => (prev - 1 + projects?.length) % projects?.length);
                  setIsAutoPlaying(false);
                }}
                className="p-3 bg-card hover:bg-muted rounded-full shadow-brand transition-all duration-200 hover:scale-110"
              >
                <Icon name="ChevronLeft" size={20} />
              </button>

              <div className="flex space-x-2">
                {projects?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setActiveProject(index);
                      setIsAutoPlaying(false);
                    }}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === activeProject 
                        ? 'bg-primary scale-125' :'bg-border hover:bg-primary/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={() => {
                  setActiveProject((prev) => (prev + 1) % projects?.length);
                  setIsAutoPlaying(false);
                }}
                className="p-3 bg-card hover:bg-muted rounded-full shadow-brand transition-all duration-200 hover:scale-110"
              >
                <Icon name="ChevronRight" size={20} />
              </button>
            </div>
          </div>

          {/* Project Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-accent font-bold text-text-primary mb-2">
                {currentProject?.title}
              </h3>
              <div className="flex items-center space-x-4 text-text-secondary mb-4">
                <div className="flex items-center space-x-1">
                  <Icon name="MapPin" size={16} />
                  <span>{currentProject?.location}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Icon name="Building" size={16} />
                  <span>{currentProject?.client}</span>
                </div>
              </div>
            </div>

            {/* Challenge & Solution */}
            <div className="space-y-4">
              <div className="bg-card p-4 rounded-lg border-l-4 border-destructive">
                <h4 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Icon name="AlertTriangle" size={16} className="mr-2 text-destructive" />
                  Challenge
                </h4>
                <p className="text-text-secondary text-sm">{currentProject?.challenge}</p>
              </div>

              <div className="bg-card p-4 rounded-lg border-l-4 border-primary">
                <h4 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Icon name="Lightbulb" size={16} className="mr-2 text-primary" />
                  Solution
                </h4>
                <p className="text-text-secondary text-sm">{currentProject?.solution}</p>
              </div>
            </div>

            {/* Results */}
            <div>
              <h4 className="font-semibold text-text-primary mb-3 flex items-center">
                <Icon name="TrendingUp" size={16} className="mr-2 text-success" />
                Key Results
              </h4>
              <ul className="space-y-2">
                {currentProject?.results?.map((result, index) => (
                  <li key={index} className="flex items-center space-x-2 text-sm text-text-secondary">
                    <Icon name="CheckCircle" size={14} className="text-success flex-shrink-0" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products Used */}
            <div>
              <h4 className="font-semibold text-text-primary mb-3">Products Used</h4>
              <div className="flex flex-wrap gap-2">
                {currentProject?.products?.map((product, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                  >
                    {product}
                  </span>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            <div className="bg-muted p-6 rounded-lg">
              <div className="flex items-start space-x-3">
                <Icon name="Quote" size={20} className="text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="text-text-primary italic mb-3">"{currentProject?.testimonial}"</p>
                  <div className="text-sm text-text-secondary">
                    <div className="font-medium">{currentProject?.clientRole}</div>
                    <div>{currentProject?.client}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button
              variant="default"
              size="lg"
              iconName="ArrowRight"
              iconPosition="right"
              className="w-full sm:w-auto"
              onClick={() => window.location.href = '/project-showcase'}
            >
              View All Projects
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-card rounded-2xl p-8 shadow-brand">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-text-secondary">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-text-secondary">Client Satisfaction</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2M+</div>
            <div className="text-sm text-text-secondary">Sq Ft Installed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-sm text-text-secondary">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcaseSection;