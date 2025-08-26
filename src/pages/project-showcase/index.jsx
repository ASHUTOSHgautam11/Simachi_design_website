import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import ProjectCard from './components/ProjectCard';
import ProjectFilters from './components/ProjectFilters';
import ProjectModal from './components/ProjectModal';
import FeaturedProject from './components/FeaturedProject';
import SimilarProjects from './components/SimilarProjects';

const ProjectShowcase = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeSort, setActiveSort] = useState('recent');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProjects, setFilteredProjects] = useState([]);

  // Mock project data
  const projects = [
    {
      id: 1,
      title: "Modern Corporate Headquarters",
      description: "A stunning transformation of a 50,000 sq ft corporate space featuring premium carpet tiles that enhance productivity and reflect company values through sophisticated design.",
      category: "Commercial",
      area: "50,000",
      timeline: "8 weeks",
      location: "Mumbai, Maharashtra",
      budget: "₹45,00,000",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      challenge: `The client needed a complete flooring overhaul for their new headquarters that would accommodate heavy foot traffic while maintaining an elegant, professional appearance. The existing concrete floors were unsuitable for the modern workspace vision.`,
      solution: `We implemented a comprehensive flooring solution using our premium commercial-grade carpet tiles with advanced stain resistance and acoustic properties. The modular design allowed for easy maintenance and future reconfiguration.`,
      architect: {
        name: "Priya Sharma",
        role: "Principal Architect",
        company: "Sharma Design Studio",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg",
        quote: "Simachi's flooring solutions perfectly complemented our vision for a modern, sustainable workspace."
      },
      beforeAfter: {
        before: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        after: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop"
      },
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      products: [
        {
          name: "Executive Series Pro",
          description: "Premium commercial carpet tiles with enhanced durability",
          image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop",
          coverage: "35,000 sq ft"
        },
        {
          name: "Acoustic Comfort Plus",
          description: "Sound-absorbing tiles for meeting rooms",
          image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
          coverage: "15,000 sq ft"
        }
      ],
      technicalDetails: [
        { label: "Installation Method", value: "Glue-down with tackifier" },
        { label: "Subfloor Preparation", value: "Concrete grinding & leveling" },
        { label: "Acoustic Rating", value: "NRC 0.35" },
        { label: "Fire Rating", value: "Class 1 (A)" },
        { label: "Warranty Period", value: "15 years commercial" },
        { label: "Maintenance Schedule", value: "Daily vacuum, weekly deep clean" }
      ],
      testimonials: [
        {
          name: "Rajesh Kumar",
          role: "Facilities Manager",
          avatar: "https://randomuser.me/api/portraits/men/45.jpg",
          rating: 5,
          comment: "The flooring has exceeded our expectations. Easy to maintain and looks as good as new after two years of heavy use."
        },
        {
          name: "Priya Sharma",
          role: "Principal Architect",
          avatar: "https://randomuser.me/api/portraits/women/32.jpg",
          rating: 5,
          comment: "Simachi\'s team was professional throughout the project. The quality and finish are exceptional."
        }
      ]
    },
    {
      id: 2,
      title: "Luxury Residential Villa",
      description: "An elegant residential transformation featuring handcrafted carpet tiles that bring warmth and sophistication to every room while maintaining durability for family living.",
      category: "Residential",
      area: "8,500",
      timeline: "4 weeks",
      location: "Gurgaon, Haryana",
      budget: "₹12,00,000",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
      challenge: `The homeowners wanted luxury flooring that would be both beautiful and practical for a family with young children. The existing marble floors were cold and slippery, creating safety concerns.`,
      solution: `We designed a custom flooring plan using our residential luxury collection with stain-resistant technology and soft-touch fibers. The warm tones and textures created a cozy yet elegant atmosphere throughout the home.`,
      architect: {
        name: "Arjun Mehta",
        role: "Interior Designer",
        company: "Mehta Interiors",
        avatar: "https://randomuser.me/api/portraits/men/28.jpg",
        quote: "The transformation was remarkable. Simachi's flooring brought the entire design concept together beautifully."
      },
      beforeAfter: {
        before: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        after: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      },
      gallery: [
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
      ],
      products: [
        {
          name: "Luxury Home Collection",
          description: "Premium residential carpet tiles with comfort backing",
          image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop",
          coverage: "6,500 sq ft"
        },
        {
          name: "Kids Safe Series",
          description: "Child-friendly tiles with antimicrobial treatment",
          image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
          coverage: "2,000 sq ft"
        }
      ],
      technicalDetails: [
        { label: "Installation Method", value: "Floating installation" },
        { label: "Subfloor Type", value: "Concrete with moisture barrier" },
        { label: "Comfort Rating", value: "Premium cushion backing" },
        { label: "Stain Resistance", value: "Advanced protection coating" },
        { label: "Warranty Period", value: "10 years residential" },
        { label: "Care Instructions", value: "Regular vacuuming, spot cleaning" }
      ],
      testimonials: [
        {
          name: "Sneha Gupta",
          role: "Homeowner",
          avatar: "https://randomuser.me/api/portraits/women/35.jpg",
          rating: 5,
          comment: "Our home feels so much warmer and more comfortable now. The kids love playing on the soft flooring."
        }
      ]
    },
    {
      id: 3,
      title: "Boutique Hotel Renovation",
      description: "A complete hospitality flooring makeover that combines luxury aesthetics with commercial durability, creating an unforgettable guest experience across 200 rooms and common areas.",
      category: "Hospitality",
      area: "75,000",
      timeline: "12 weeks",
      location: "Jaipur, Rajasthan",
      budget: "₹85,00,000",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop",
      challenge: `The hotel needed flooring that could withstand constant foot traffic while maintaining a luxurious appearance. The previous flooring showed wear quickly and required frequent replacement.`,
      solution: `We implemented a zoned approach using different tile specifications for high-traffic areas versus guest rooms, all coordinated with the hotel's design theme. Our hospitality-grade tiles provided the perfect balance of durability and elegance.`,
      architect: {
        name: "Kavya Reddy",
        role: "Hospitality Designer",
        company: "Reddy Design Group",
        avatar: "https://randomuser.me/api/portraits/women/29.jpg",
        quote: "The flooring transformation elevated the entire guest experience. It's both beautiful and incredibly practical."
      },
      beforeAfter: {
        before: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",after: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop"
      },
      gallery: [
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
      ],
      products: [
        {
          name: "Hospitality Elite",description: "Heavy-duty carpet tiles for high-traffic areas",image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",coverage: "45,000 sq ft"
        },
        {
          name: "Guest Room Comfort",description: "Luxury tiles with noise reduction properties",image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop",coverage: "30,000 sq ft"
        }
      ],
      technicalDetails: [
        { label: "Installation Method", value: "Adhesive with seam sealing" },
        { label: "Traffic Rating", value: "Extra Heavy Commercial" },
        { label: "Acoustic Performance", value: "NRC 0.40" },
        { label: "Stain Resistance", value: "Commercial grade protection" },
        { label: "Warranty Period", value: "12 years commercial" },
        { label: "Maintenance Protocol", value: "Professional cleaning schedule" }
      ],
      testimonials: [
        {
          name: "Vikram Singh",role: "Hotel General Manager",avatar: "https://randomuser.me/api/portraits/men/42.jpg",rating: 5,comment: "Guest satisfaction scores have improved significantly since the renovation. The flooring looks stunning and performs excellently."
        }
      ]
    },
    {
      id: 4,
      title: "Educational Institution Campus",description: "A comprehensive flooring solution for a modern university campus, designed to handle heavy student traffic while creating inspiring learning environments across multiple buildings.",category: "Institutional",area: "120,000",timeline: "16 weeks",location: "Pune, Maharashtra",budget: "₹95,00,000",image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
      challenge: `The university required flooring that could handle thousands of students daily while maintaining a professional academic atmosphere. Budget constraints required a cost-effective yet durable solution.`,
      solution: `We developed a comprehensive campus flooring plan using our institutional-grade tiles with enhanced durability and easy maintenance. Color coding helped with wayfinding while creating distinct zones for different academic departments.`,
      architect: {
        name: "Dr. Anita Joshi",role: "Campus Architect",company: "Educational Spaces Design",avatar: "https://randomuser.me/api/portraits/women/48.jpg",quote: "Simachi understood our unique requirements and delivered a solution that balances functionality with aesthetics perfectly."
      },
      beforeAfter: {
        before: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop",after: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop"
      },
      gallery: [
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop","https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop"
      ],
      products: [
        {
          name: "Campus Durable Pro",description: "Heavy-duty tiles designed for educational environments",image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=100&h=100&fit=crop",coverage: "80,000 sq ft"
        },
        {
          name: "Study Zone Comfort",description: "Acoustic tiles for libraries and study areas",image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",coverage: "40,000 sq ft"
        }
      ],
      technicalDetails: [
        { label: "Installation Method", value: "Direct glue-down system" },
        { label: "Traffic Classification", value: "Extreme Heavy Duty" },
        { label: "Acoustic Rating", value: "NRC 0.45" },
        { label: "Maintenance Frequency", value: "Daily cleaning protocol" },
        { label: "Warranty Period", value: "20 years institutional" },
        { label: "Safety Features", value: "Slip-resistant surface" }
      ],
      testimonials: [
        {
          name: "Prof. Ramesh Kumar",role: "Dean of Engineering",avatar: "https://randomuser.me/api/portraits/men/55.jpg",rating: 5,comment: "The flooring has transformed our campus environment. Students and faculty appreciate the improved acoustics and comfort."
        }
      ]
    }
  ];

  // Featured project (first project)
  const featuredProject = projects?.[0];

  // Similar projects (excluding featured)
  const similarProjects = projects?.slice(1, 4);

  // Filter and sort projects
  useEffect(() => {
    let filtered = projects;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered?.filter(project => 
        project?.category?.toLowerCase() === activeCategory?.toLowerCase()
      );
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered?.filter(project =>
        project?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        project?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        project?.architect?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    // Sort projects
    switch (activeSort) {
      case 'area':
        filtered?.sort((a, b) => parseInt(b?.area?.replace(',', '')) - parseInt(a?.area?.replace(',', '')));
        break;
      case 'rating':
        filtered?.sort((a, b) => 5 - 5); // All projects have 5 stars
        break;
      case 'timeline':
        filtered?.sort((a, b) => {
          const aWeeks = parseInt(a?.timeline?.split(' ')?.[0]);
          const bWeeks = parseInt(b?.timeline?.split(' ')?.[0]);
          return aWeeks - bWeeks;
        });
        break;
      default: // recent
        filtered?.sort((a, b) => b?.id - a?.id);
    }

    setFilteredProjects(filtered);
  }, [activeCategory, activeSort, searchTerm]);

  const handleViewDetails = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setActiveSort('recent');
    setSearchTerm('');
  };

  return (
    <>
      <Helmet>
        <title>Project Showcase - Transformative Flooring Solutions | Simachi Designs</title>
        <meta name="description" content="Explore our portfolio of transformative flooring projects across residential, commercial, hospitality, and institutional sectors. See how Simachi Designs creates stunning spaces." />
        <meta name="keywords" content="flooring projects, carpet tiles showcase, commercial flooring, residential flooring, hospitality flooring, institutional flooring, before after, case studies" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 bg-gradient-to-br from-background to-muted">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center max-w-4xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Icon name="Image" size={16} />
                <span>Project Showcase</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-accent font-semibold text-text-primary mb-6">
                Transformative
                <span className="text-primary"> Flooring</span>
                <br />Solutions
              </h1>
              
              <p className="text-xl text-text-secondary mb-8 leading-relaxed">
                Discover how Simachi Designs transforms spaces across residential, commercial, 
                hospitality, and institutional sectors through innovative carpet tile solutions 
                that combine beauty with performance.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  variant="default"
                  size="lg"
                  iconName="Play"
                  iconPosition="left"
                  iconSize={20}
                  className="bg-primary hover:bg-primary/90"
                >
                  Watch Project Stories
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={20}
                  className="hover:bg-primary hover:text-white hover:border-primary"
                >
                  Download Portfolio
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Project */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FeaturedProject 
              project={featuredProject} 
              onViewDetails={handleViewDetails}
            />
          </div>
        </section>

        {/* Filters */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <ProjectFilters
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              activeSort={activeSort}
              onSortChange={setActiveSort}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onClearFilters={handleClearFilters}
            />
          </div>
        </section>

        {/* Projects Grid */}
        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-semibold text-text-primary mb-2">
                  All Projects
                </h2>
                <p className="text-text-secondary">
                  {filteredProjects?.length} project{filteredProjects?.length !== 1 ? 's' : ''} found
                </p>
              </div>
            </div>

            {filteredProjects?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects?.map((project) => (
                  <ProjectCard
                    key={project?.id}
                    project={project}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Icon name="Search" size={48} className="text-text-secondary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  No projects found
                </h3>
                <p className="text-text-secondary mb-6">
                  Try adjusting your filters or search terms
                </p>
                <Button
                  variant="outline"
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={16}
                  onClick={handleClearFilters}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Similar Projects */}
        <section className="py-16 bg-muted">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <SimilarProjects 
              projects={similarProjects}
              onViewProject={handleViewDetails}
            />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-conversion-accent">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-accent font-semibold text-white mb-6">
              Ready to Transform Your Space?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let our experts help you create a flooring solution that exceeds expectations. 
              Schedule a consultation to discuss your project requirements.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="secondary"
                size="lg"
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                className="bg-white text-primary hover:bg-white/90"
              >
                Schedule Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                iconSize={20}
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Call Now: +91 98765 43210
              </Button>
            </div>
          </div>
        </section>

        {/* Project Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </>
  );
};

export default ProjectShowcase;