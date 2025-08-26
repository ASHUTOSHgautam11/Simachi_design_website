import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Icon from '../../../components/AppIcon';

const SupportSection = () => {
  const [activeTab, setActiveTab] = useState('contact');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const supportChannels = [
    {
      id: 'technical',
      title: 'Technical Support',
      description: 'Get expert help with specifications, installation, and technical queries',
      icon: 'Settings',
      availability: '24/7',
      responseTime: '< 2 hours',
      contact: '+91 1800-SIMACHI'
    },
    {
      id: 'sales',
      title: 'Sales Support',
      description: 'Pricing, quotations, and project consultation with our sales team',
      icon: 'Users',
      availability: 'Mon-Sat 9AM-7PM',
      responseTime: '< 1 hour',
      contact: 'sales@simachi.com'
    },
    {
      id: 'samples',
      title: 'Sample Coordination',
      description: 'Order samples, track deliveries, and manage sample libraries',
      icon: 'Package',
      availability: 'Mon-Fri 9AM-6PM',
      responseTime: '< 4 hours',
      contact: 'samples@simachi.com'
    },
    {
      id: 'training',
      title: 'Training & Education',
      description: 'CPE credits, technical training, and professional development',
      icon: 'GraduationCap',
      availability: 'By Appointment',
      responseTime: '< 24 hours',
      contact: 'training@simachi.com'
    }
  ];

  const faqCategories = [
    {
      id: 'specifications',
      name: 'Technical Specifications',
      questions: [
        {
          q: "What are the fire safety ratings for commercial carpet tiles?",
          a: "All our commercial carpet tiles meet Class 1 fire safety standards with flame spread ratings below 25 and smoke development below 450, complying with ASTM E84 and NFPA 253 standards."
        },
        {
          q: "How do I calculate the acoustic performance requirements?",
          a: "Our acoustic carpet tiles provide NRC ratings from 0.25 to 0.55. For open offices, we recommend NRC 0.35+, while conference rooms benefit from NRC 0.45+ ratings."
        },
        {
          q: "What backing materials are available for different applications?",
          a: "We offer multiple backing options: EcoWorx for sustainability, ActionBac for high-traffic areas, and CQuest for moisture-prone environments."
        }
      ]
    },
    {
      id: 'installation',
      name: 'Installation & Maintenance',
      questions: [
        {
          q: "What subfloor preparation is required for carpet tile installation?",
          a: "Subfloors must be clean, dry, level (within 3mm over 3m), and structurally sound. Moisture content should be below 75% RH for concrete and 12% for wood subfloors."
        },
        {
          q: "Can carpet tiles be installed over existing flooring?",
          a: "Yes, carpet tiles can be installed over most existing hard surfaces if they're level, clean, and properly adhered. Existing carpet must be removed."
        },
        {
          q: "What is the recommended maintenance schedule?",
          a: "Daily vacuuming, weekly spot cleaning, monthly deep cleaning, and annual professional maintenance ensure optimal performance and warranty compliance."
        }
      ]
    },
    {
      id: 'ordering',
      name: 'Ordering & Delivery',
      questions: [
        {
          q: "What is the minimum order quantity for custom projects?",
          a: "Standard products have no minimum order. Custom colors require 500 sq ft minimum, while completely custom designs require 2,000 sq ft minimum."
        },
        {
          q: "How long does delivery take for standard products?",
          a: "Standard products ship within 3-5 business days. Custom orders typically require 4-6 weeks depending on complexity and quantity."
        },
        {
          q: "Do you offer sample coordination for large projects?",
          a: "Yes, we provide dedicated sample coordination including project-specific sample boards, installation samples, and on-site sample libraries."
        }
      ]
    }
  ];

  const handleContactSubmit = (e) => {
    e?.preventDefault();
    alert('Thank you for your inquiry! Our team will contact you within 24 hours.');
    setContactForm({
      name: '',
      email: '',
      company: '',
      phone: '',
      projectType: '',
      message: ''
    });
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-text-primary mb-4">
            Professional Support & Resources
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Get the expert support you need with dedicated technical assistance, training resources, and comprehensive documentation
          </p>
        </div>

        {/* Support Channels */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {supportChannels?.map((channel) => (
            <div key={channel?.id} className="bg-surface rounded-xl shadow-brand border border-border p-6 text-center hover:shadow-brand-lg transition-shadow duration-200">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={channel?.icon} size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {channel?.title}
              </h3>
              <p className="text-text-secondary text-sm mb-4">
                {channel?.description}
              </p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-center space-x-2 text-xs">
                  <Icon name="Clock" size={12} className="text-accent" />
                  <span className="text-text-secondary">{channel?.availability}</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-xs">
                  <Icon name="Zap" size={12} className="text-success" />
                  <span className="text-text-secondary">Response: {channel?.responseTime}</span>
                </div>
              </div>

              <div className="text-sm font-medium text-primary mb-4">
                {channel?.contact}
              </div>

              <Button
                variant="outline"
                size="sm"
                fullWidth
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={14}
              >
                Contact Now
              </Button>
            </div>
          ))}
        </div>

        {/* Support Tabs */}
        <div className="bg-surface rounded-2xl shadow-brand-lg border border-border overflow-hidden">
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('contact')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors duration-200 ${
                activeTab === 'contact' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="MessageCircle" size={20} className="inline mr-2" />
              Contact Form
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors duration-200 ${
                activeTab === 'faq' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="HelpCircle" size={20} className="inline mr-2" />
              FAQ
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors duration-200 ${
                activeTab === 'resources' ?'text-primary border-b-2 border-primary bg-primary/5' :'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon name="BookOpen" size={20} className="inline mr-2" />
              Resources
            </button>
          </div>

          <div className="p-8">
            {activeTab === 'contact' && (
              <div className="max-w-2xl mx-auto">
                <h3 className="text-2xl font-bold text-text-primary mb-6 text-center">
                  Get Professional Support
                </h3>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      type="text"
                      placeholder="Your full name"
                      value={contactForm?.name}
                      onChange={(e) => setContactForm({...contactForm, name: e?.target?.value})}
                      required
                    />
                    <Input
                      label="Email Address"
                      type="email"
                      placeholder="your.email@company.com"
                      value={contactForm?.email}
                      onChange={(e) => setContactForm({...contactForm, email: e?.target?.value})}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <Input
                      label="Company Name"
                      type="text"
                      placeholder="Your company or firm"
                      value={contactForm?.company}
                      onChange={(e) => setContactForm({...contactForm, company: e?.target?.value})}
                      required
                    />
                    <Input
                      label="Phone Number"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={contactForm?.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e?.target?.value})}
                      required
                    />
                  </div>

                  <Input
                    label="Project Type"
                    type="text"
                    placeholder="Commercial Office, Hospitality, Residential, etc."
                    value={contactForm?.projectType}
                    onChange={(e) => setContactForm({...contactForm, projectType: e?.target?.value})}
                  />

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Project Details
                    </label>
                    <textarea
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                      rows="4"
                      placeholder="Tell us about your project requirements, timeline, and any specific questions..."
                      value={contactForm?.message}
                      onChange={(e) => setContactForm({...contactForm, message: e?.target?.value})}
                      required
                    ></textarea>
                  </div>

                  <Button
                    type="submit"
                    variant="default"
                    size="lg"
                    fullWidth
                    iconName="Send"
                    iconPosition="left"
                    className="bg-primary hover:bg-primary/90"
                  >
                    Send Inquiry
                  </Button>
                </form>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-8">
                {faqCategories?.map((category) => (
                  <div key={category?.id}>
                    <h3 className="text-xl font-semibold text-text-primary mb-4">
                      {category?.name}
                    </h3>
                    <div className="space-y-4">
                      {category?.questions?.map((faq, index) => (
                        <div key={index} className="bg-muted/30 rounded-lg p-6">
                          <h4 className="font-medium text-text-primary mb-2">
                            {faq?.q}
                          </h4>
                          <p className="text-text-secondary text-sm">
                            {faq?.a}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'resources' && (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="Video" size={32} className="text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">Video Tutorials</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Step-by-step installation and maintenance videos
                  </p>
                  <Button variant="outline" size="sm">Watch Now</Button>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="Award" size={32} className="text-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">CPE Credits</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Continuing education programs for professionals
                  </p>
                  <Button variant="outline" size="sm">Learn More</Button>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="Calendar" size={32} className="text-conversion-accent mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">Webinars</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Monthly technical webinars and product updates
                  </p>
                  <Button variant="outline" size="sm">Register</Button>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="FileText" size={32} className="text-success mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">White Papers</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Industry insights and technical research papers
                  </p>
                  <Button variant="outline" size="sm">Download</Button>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="Users" size={32} className="text-warning mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">Community</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Connect with other professionals and share experiences
                  </p>
                  <Button variant="outline" size="sm">Join Now</Button>
                </div>

                <div className="bg-muted/30 rounded-lg p-6 text-center">
                  <Icon name="Smartphone" size={32} className="text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-text-primary mb-2">Mobile App</h4>
                  <p className="text-text-secondary text-sm mb-4">
                    Access resources and tools on-the-go
                  </p>
                  <Button variant="outline" size="sm">Download</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportSection;