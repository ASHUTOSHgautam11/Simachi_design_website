import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !project) return null;

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'Eye' },
    { id: 'gallery', name: 'Gallery', icon: 'Image' },
    { id: 'specifications', name: 'Specifications', icon: 'FileText' },
    { id: 'testimonials', name: 'Testimonials', icon: 'MessageSquare' }
  ];

  const nextImage = () => {
    setActiveImageIndex((prev) => 
      prev === project?.gallery?.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => 
      prev === 0 ? project?.gallery?.length - 1 : prev - 1
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-surface rounded-2xl shadow-brand-lg max-w-6xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-semibold text-text-primary">
              {project?.title}
            </h2>
            <p className="text-text-secondary mt-1">
              {project?.location} • {project?.area} sq ft
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            iconSize={20}
            onClick={onClose}
            className="hover:bg-muted"
          />
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex space-x-8 px-6">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 transition-colors duration-200 ${
                  activeTab === tab?.id
                    ? 'border-primary text-primary' :'border-transparent text-text-secondary hover:text-primary'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="font-medium">{tab?.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="relative rounded-xl overflow-hidden mb-4">
                  <Image
                    src={project?.beforeAfter?.after}
                    alt="After transformation"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-success text-white px-3 py-1 rounded-full text-sm font-medium">
                      After
                    </span>
                  </div>
                </div>
                <div className="relative rounded-xl overflow-hidden">
                  <Image
                    src={project?.beforeAfter?.before}
                    alt="Before transformation"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-muted text-text-primary px-3 py-1 rounded-full text-sm font-medium">
                      Before
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Project Challenge
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {project?.challenge}
                </p>
                
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Our Solution
                </h3>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {project?.solution}
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Calendar" size={16} className="text-primary" />
                      <span className="text-sm font-medium text-text-primary">Timeline</span>
                    </div>
                    <p className="text-text-secondary">{project?.timeline}</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="DollarSign" size={16} className="text-primary" />
                      <span className="text-sm font-medium text-text-primary">Budget</span>
                    </div>
                    <p className="text-text-secondary">{project?.budget}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div>
              <div className="relative rounded-xl overflow-hidden mb-6">
                <Image
                  src={project?.gallery?.[activeImageIndex]}
                  alt={`Gallery image ${activeImageIndex + 1}`}
                  className="w-full h-96 object-cover"
                />
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-surface/90 backdrop-blur-sm rounded-full p-2 hover:bg-surface transition-colors duration-200"
                >
                  <Icon name="ChevronLeft" size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-surface/90 backdrop-blur-sm rounded-full p-2 hover:bg-surface transition-colors duration-200"
                >
                  <Icon name="ChevronRight" size={20} />
                </button>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex space-x-2">
                    {project?.gallery?.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                          index === activeImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {project?.gallery?.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative rounded-lg overflow-hidden ${
                      index === activeImageIndex ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-20 object-cover hover:scale-105 transition-transform duration-200"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Products Used
                </h3>
                <div className="space-y-4">
                  {project?.products?.map((product, index) => (
                    <div key={index} className="bg-muted rounded-lg p-4">
                      <div className="flex items-center space-x-4">
                        <Image
                          src={product?.image}
                          alt={product?.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-text-primary">
                            {product?.name}
                          </h4>
                          <p className="text-sm text-text-secondary">
                            {product?.description}
                          </p>
                          <p className="text-sm text-primary font-medium mt-1">
                            {product?.coverage} coverage
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-text-primary mb-4">
                  Technical Details
                </h3>
                <div className="space-y-4">
                  {project?.technicalDetails?.map((detail, index) => (
                    <div key={index} className="flex justify-between py-3 border-b border-border">
                      <span className="text-text-secondary">{detail?.label}</span>
                      <span className="text-text-primary font-medium">{detail?.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              {project?.testimonials?.map((testimonial, index) => (
                <div key={index} className="bg-muted rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-medium text-text-primary">
                          {testimonial?.name}
                        </h4>
                        <span className="text-sm text-text-secondary">
                          • {testimonial?.role}
                        </span>
                        <div className="flex items-center space-x-1 text-cta-gold">
                          {[...Array(testimonial?.rating)]?.map((_, i) => (
                            <Icon key={i} name="Star" size={12} className="fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-text-secondary leading-relaxed">
                        "{testimonial?.comment}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src={project?.architect?.avatar}
                alt={project?.architect?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="font-medium text-text-primary">
                  {project?.architect?.name}
                </p>
                <p className="text-sm text-text-secondary">
                  {project?.architect?.role} • {project?.architect?.company}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                iconSize={16}
              >
                Download Specs
              </Button>
              <Button
                variant="default"
                iconName="MessageCircle"
                iconPosition="left"
                iconSize={16}
                className="bg-conversion-accent hover:bg-conversion-accent/90"
              >
                Request Consultation
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;