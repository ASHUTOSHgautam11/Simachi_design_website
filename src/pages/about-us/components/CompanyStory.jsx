import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CompanyStory = () => {
  const milestones = [
    {
      year: "1995",
      title: "Foundation Laid",
      description: "Started as a small family business with a vision to transform spaces through quality flooring solutions.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2005",
      title: "Innovation Breakthrough",
      description: "Introduced eco-friendly manufacturing processes and sustainable material sourcing.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2015",
      title: "Digital Transformation",
      description: "Launched advanced visualization tools and digital design consultation services.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      year: "2025",
      title: "Future Forward",
      description: "Leading the industry with AI-powered design solutions and carbon-neutral manufacturing.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full text-accent text-sm font-medium mb-6">
            <Icon name="Clock" size={16} className="mr-2" />
            Our Journey
          </div>
          <h2 className="text-3xl lg:text-4xl font-accent font-bold text-text-primary mb-6">
            Three Decades of Innovation
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            From humble beginnings to industry leadership, our story is one of continuous innovation, 
            unwavering quality, and deep commitment to transforming spaces across India.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden lg:block"></div>

          <div className="space-y-12 lg:space-y-16">
            {milestones?.map((milestone, index) => (
              <div key={milestone?.year} className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}>
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-surface shadow-brand hidden lg:block z-10"></div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                  <div className="bg-card rounded-xl p-8 shadow-brand border border-border hover-lift">
                    <div className="text-primary font-bold text-2xl mb-2">{milestone?.year}</div>
                    <h3 className="text-xl font-semibold text-text-primary mb-4">{milestone?.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{milestone?.description}</p>
                  </div>
                </div>

                {/* Image */}
                <div className="flex-1">
                  <div className="relative rounded-xl overflow-hidden shadow-brand">
                    <Image
                      src={milestone?.image}
                      alt={`${milestone?.title} - ${milestone?.year}`}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/20 to-transparent"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Company Values */}
        <div className="mt-20 pt-20 border-t border-border">
          <div className="text-center mb-12">
            <h3 className="text-2xl lg:text-3xl font-accent font-bold text-text-primary mb-4">
              Our Core Values
            </h3>
            <p className="text-text-secondary max-w-2xl mx-auto">
              These principles guide every decision we make and every floor we craft.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "Award",
                title: "Excellence",
                description: "Uncompromising quality in every tile, every installation, every interaction."
              },
              {
                icon: "Lightbulb",
                title: "Innovation",
                description: "Continuously pushing boundaries with new materials and technologies."
              },
              {
                icon: "Leaf",
                title: "Sustainability",
                description: "Protecting our planet through responsible manufacturing and sourcing."
              },
              {
                icon: "Heart",
                title: "Integrity",
                description: "Building trust through transparency, honesty, and ethical practices."
              }
            ]?.map((value, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon name={value?.icon} size={24} className="text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-text-primary mb-2">{value?.title}</h4>
                <p className="text-text-secondary text-sm leading-relaxed">{value?.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStory;