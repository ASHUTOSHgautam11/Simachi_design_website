import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TeamSection = () => {
  const [activeCategory, setActiveCategory] = useState('leadership');

  const teamCategories = [
    { id: 'leadership', name: 'Leadership', icon: 'Crown' },
    { id: 'design', name: 'Design Team', icon: 'Palette' },
    { id: 'manufacturing', name: 'Manufacturing', icon: 'Settings' },
    { id: 'sales', name: 'Sales & Support', icon: 'Users' }
  ];

  const teamMembers = {
    leadership: [
      {
        id: 1,
        name: "Rajesh Simachi",
        position: "Founder & CEO",
        experience: "28 years",
        specialization: "Strategic Vision & Industry Innovation",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Visionary leader who transformed a small family business into India\'s premier flooring solutions provider. Pioneer in sustainable manufacturing practices.",
        achievements: ["Industry Excellence Award 2023", "Sustainability Champion 2022", "Entrepreneur of the Year 2021"],
        linkedin: "#",
        email: "rajesh@simachi.com"
      },
      {
        id: 2,
        name: "Priya Sharma",
        position: "Chief Design Officer",
        experience: "15 years",
        specialization: "Product Innovation & Design Strategy",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Award-winning designer with expertise in contemporary flooring solutions. Led the development of our signature eco-luxury collection.",
        achievements: ["Design Innovation Award 2024", "Best Product Launch 2023", "Women in Design Recognition 2022"],
        linkedin: "#",
        email: "priya@simachi.com"
      }
    ],
    design: [
      {
        id: 3,
        name: "Arjun Patel",
        position: "Senior Design Architect",
        experience: "12 years",
        specialization: "Commercial Space Design & Pattern Development",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Expert in large-scale commercial installations with focus on hospitality and corporate environments. Created over 200 custom patterns.",
        achievements: ["Commercial Design Excellence 2023", "Pattern Innovation Award 2022"],
        linkedin: "#",
        email: "arjun@simachi.com"
      },
      {
        id: 4,
        name: "Meera Krishnan",
        position: "Residential Design Specialist",
        experience: "10 years",
        specialization: "Luxury Residential & Custom Solutions",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Specializes in creating bespoke flooring solutions for high-end residential projects. Expert in color psychology and spatial design.",
        achievements: ["Residential Excellence Award 2023", "Customer Choice Award 2022"],
        linkedin: "#",
        email: "meera@simachi.com"
      }
    ],
    manufacturing: [
      {
        id: 5,
        name: "Vikram Singh",
        position: "Head of Manufacturing",
        experience: "20 years",
        specialization: "Quality Control & Production Excellence",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Manufacturing expert ensuring every product meets our exacting standards. Implemented ISO 9001 quality management systems.",
        achievements: ["Manufacturing Excellence 2023", "Quality Leadership Award 2022"],
        linkedin: "#",
        email: "vikram@simachi.com"
      },
      {
        id: 6,
        name: "Anita Reddy",
        position: "Sustainability Manager",
        experience: "8 years",
        specialization: "Eco-friendly Manufacturing & Green Certifications",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Environmental engineer driving our carbon-neutral initiatives. Led the transition to 100% renewable energy in manufacturing.",
        achievements: ["Green Manufacturing Award 2024", "Sustainability Innovation 2023"],
        linkedin: "#",
        email: "anita@simachi.com"
      }
    ],
    sales: [
      {
        id: 7,
        name: "Rohit Gupta",
        position: "Sales Director",
        experience: "14 years",
        specialization: "B2B Sales & Client Relationship Management",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Sales leader with deep understanding of architect and designer needs. Built relationships with over 500 design professionals.",
        achievements: ["Sales Excellence 2023", "Client Satisfaction Award 2022"],
        linkedin: "#",
        email: "rohit@simachi.com"
      },
      {
        id: 8,
        name: "Kavya Nair",
        position: "Customer Success Manager",
        experience: "6 years",
        specialization: "Customer Experience & Technical Support",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
        bio: "Dedicated to ensuring exceptional customer experiences from consultation to installation completion. Expert in technical specifications.",
        achievements: ["Customer Excellence Award 2023", "Support Innovation 2022"],
        linkedin: "#",
        email: "kavya@simachi.com"
      }
    ]
  };

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Icon name="Users" size={16} className="mr-2" />
            Our Team
          </div>
          <h2 className="text-3xl lg:text-4xl font-accent font-bold text-text-primary mb-6">
            Meet the Experts Behind Excellence
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Our diverse team of professionals brings together decades of experience, 
            innovative thinking, and unwavering commitment to quality.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {teamCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveCategory(category?.id)}
              className={`flex items-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category?.id
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-surface text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} className="mr-2" />
              {category?.name}
            </button>
          ))}
        </div>

        {/* Team Members Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {teamMembers?.[activeCategory]?.map((member) => (
            <div key={member?.id} className="bg-surface rounded-xl p-8 shadow-brand border border-border hover-lift">
              <div className="flex flex-col sm:flex-row gap-6">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden shadow-brand">
                    <Image
                      src={member?.image}
                      alt={member?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Member Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-text-primary mb-1">{member?.name}</h3>
                  <p className="text-primary font-medium mb-2">{member?.position}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-4">
                    <div className="flex items-center">
                      <Icon name="Clock" size={14} className="mr-1" />
                      {member?.experience}
                    </div>
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="mr-1" />
                      Specialist
                    </div>
                  </div>

                  <p className="text-sm text-text-secondary mb-4 leading-relaxed">{member?.bio}</p>

                  {/* Specialization */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-text-primary mb-2">Specialization:</h4>
                    <p className="text-sm text-text-secondary">{member?.specialization}</p>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-text-primary mb-2">Recent Achievements:</h4>
                    <div className="space-y-1">
                      {member?.achievements?.map((achievement, index) => (
                        <div key={index} className="flex items-center text-sm text-text-secondary">
                          <Icon name="Award" size={12} className="mr-2 text-primary" />
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Contact */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Linkedin"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Connect
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Mail"
                      iconPosition="left"
                      iconSize={14}
                    >
                      Email
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Join Our Team CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary to-conversion-accent rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-2xl lg:text-3xl font-accent font-bold mb-4">
              Join Our Growing Team
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              We're always looking for passionate professionals who share our commitment to excellence and innovation in flooring solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                iconName="Briefcase"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90"
              >
                View Open Positions
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Send"
                iconPosition="left"
                className="border-white text-white hover:bg-white/10"
              >
                Submit Resume
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;