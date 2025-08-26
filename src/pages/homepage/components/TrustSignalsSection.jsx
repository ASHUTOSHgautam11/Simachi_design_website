import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignalsSection = () => {
  const [counters, setCounters] = useState({
    sqftInstalled: 0,
    projectsCompleted: 0,
    clientSatisfaction: 0,
    yearsExperience: 0
  });

  const targetValues = {
    sqftInstalled: 2000000,
    projectsCompleted: 500,
    clientSatisfaction: 98,
    yearsExperience: 15
  };

  const awards = [
    {
      name: "Best Flooring Innovation 2024",
      organization: "Indian Interior Design Awards",
      year: "2024",
      icon: "Trophy"
    },
    {
      name: "Sustainability Excellence",
      organization: "Green Building Council",
      year: "2023",
      icon: "Leaf"
    },
    {
      name: "Customer Choice Award",
      organization: "Construction Industry Awards",
      year: "2023",
      icon: "Heart"
    },
    {
      name: "Quality Leadership",
      organization: "National Quality Forum",
      year: "2022",
      icon: "Award"
    }
  ];

  const clientLogos = [
    {
      name: "TechCorp Solutions",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=TechCorp",
      industry: "Technology"
    },
    {
      name: "Grand Palace Hotel",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=Grand+Palace",
      industry: "Hospitality"
    },
    {
      name: "MedCare Hospital",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=MedCare",
      industry: "Healthcare"
    },
    {
      name: "Greenfield Residences",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=Greenfield",
      industry: "Real Estate"
    },
    {
      name: "Metro Shopping Mall",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=Metro+Mall",
      industry: "Retail"
    },
    {
      name: "Elite Corporate Tower",
      logo: "https://via.placeholder.com/120x60/E5E7EB/6B7280?text=Elite+Tower",
      industry: "Commercial"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Rajesh Kumar",
      role: "Chief Architect",
      company: "Kumar & Associates",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      testimonial: "Simachi Designs has been our go-to partner for premium flooring solutions. Their attention to detail and commitment to sustainability aligns perfectly with our design philosophy.",
      rating: 5,
      project: "Corporate Headquarters Project"
    },
    {
      id: 2,
      name: "Priya Sharma",
      role: "Interior Designer",
      company: "Elegant Spaces",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      testimonial: "The quality and variety of their carpet tiles is exceptional. Our clients are always impressed with the final results, and the installation process is seamless.",
      rating: 5,
      project: "Luxury Residential Complex"
    },
    {
      id: 3,
      name: "Dr. Amit Patel",
      role: "Hospital Administrator",
      company: "City Medical Center",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
      testimonial: "For healthcare facilities, hygiene and durability are paramount. Simachi's healthcare-grade flooring solutions exceed all our requirements and regulatory standards.",
      rating: 5,
      project: "Medical Facility Renovation"
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const animateCounters = () => {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      Object.keys(targetValues)?.forEach((key) => {
        let currentValue = 0;
        const increment = targetValues?.[key] / steps;

        const timer = setInterval(() => {
          currentValue += increment;
          if (currentValue >= targetValues?.[key]) {
            currentValue = targetValues?.[key];
            clearInterval(timer);
          }
          setCounters(prev => ({
            ...prev,
            [key]: Math.floor(currentValue)
          }));
        }, stepDuration);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('trust-signals-section');
    if (element) {
      observer?.observe(element);
    }

    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials?.length]);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return (num / 1000000)?.toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000)?.toFixed(0) + 'K';
    }
    return num?.toString();
  };

  return (
    <section id="trust-signals-section" className="py-20 bg-gradient-to-br from-background via-muted to-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Shield" size={16} />
            <span>Trusted Excellence</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-accent font-bold text-text-primary mb-6">
            Proven Track Record of
            <span className="block text-primary">Outstanding Results</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Our commitment to excellence is reflected in every project we complete, 
            every client we serve, and every recognition we receive.
          </p>
        </div>

        {/* Live Counters */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center bg-card rounded-xl p-6 shadow-brand">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Square" size={24} className="text-primary" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
              {formatNumber(counters?.sqftInstalled)}+
            </div>
            <div className="text-sm text-text-secondary">Square Feet Installed</div>
          </div>

          <div className="text-center bg-card rounded-xl p-6 shadow-brand">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={24} className="text-success" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-success mb-2">
              {counters?.projectsCompleted}+
            </div>
            <div className="text-sm text-text-secondary">Projects Completed</div>
          </div>

          <div className="text-center bg-card rounded-xl p-6 shadow-brand">
            <div className="w-12 h-12 bg-conversion-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Heart" size={24} className="text-conversion-accent" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-conversion-accent mb-2">
              {counters?.clientSatisfaction}%
            </div>
            <div className="text-sm text-text-secondary">Client Satisfaction</div>
          </div>

          <div className="text-center bg-card rounded-xl p-6 shadow-brand">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Calendar" size={24} className="text-accent" />
            </div>
            <div className="text-3xl lg:text-4xl font-bold text-accent mb-2">
              {counters?.yearsExperience}+
            </div>
            <div className="text-sm text-text-secondary">Years Experience</div>
          </div>
        </div>

        {/* Awards Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-text-primary text-center mb-8">
            Industry Recognition & Awards
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards?.map((award, index) => (
              <div key={index} className="bg-card rounded-lg p-6 text-center shadow-brand hover:shadow-brand-lg transition-all duration-300">
                <div className="w-12 h-12 bg-cta-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={award?.icon} size={24} className="text-cta-gold" />
                </div>
                <h4 className="font-semibold text-text-primary mb-2">{award?.name}</h4>
                <p className="text-sm text-text-secondary mb-1">{award?.organization}</p>
                <p className="text-xs text-primary font-medium">{award?.year}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold text-text-primary text-center mb-8">
            What Our Clients Say
          </h3>
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl p-8 shadow-brand-lg">
              <div className="flex items-center justify-center mb-6">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={20}
                    className={`${
                      i < testimonials?.[activeTestimonial]?.rating
                        ? 'text-cta-gold fill-current' :'text-border'
                    }`}
                  />
                ))}
              </div>
              
              <blockquote className="text-lg text-text-primary text-center mb-6 italic">
                "{testimonials?.[activeTestimonial]?.testimonial}"
              </blockquote>
              
              <div className="flex items-center justify-center space-x-4">
                <Image
                  src={testimonials?.[activeTestimonial]?.image}
                  alt={testimonials?.[activeTestimonial]?.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-center">
                  <div className="font-semibold text-text-primary">
                    {testimonials?.[activeTestimonial]?.name}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {testimonials?.[activeTestimonial]?.role}, {testimonials?.[activeTestimonial]?.company}
                  </div>
                  <div className="text-xs text-primary">
                    {testimonials?.[activeTestimonial]?.project}
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === activeTestimonial 
                      ? 'bg-primary scale-125' :'bg-border hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Client Logos */}
        <div>
          <h3 className="text-2xl font-semibold text-text-primary text-center mb-8">
            Trusted by Leading Organizations
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clientLogos?.map((client, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-4 bg-card rounded-lg shadow-brand hover:shadow-brand-lg transition-all duration-300 grayscale hover:grayscale-0"
              >
                <Image
                  src={client?.logo}
                  alt={`${client?.name} logo`}
                  className="max-w-full h-8 object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignalsSection;