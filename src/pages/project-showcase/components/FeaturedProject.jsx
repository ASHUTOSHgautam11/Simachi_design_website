import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedProject = ({ project, onViewDetails }) => {
  const [activeImage, setActiveImage] = useState(0);

  const nextImage = () => {
    setActiveImage((prev) => 
      prev === project?.gallery?.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setActiveImage((prev) => 
      prev === 0 ? project?.gallery?.length - 1 : prev - 1
    );
  };

  return (
    <div className="bg-gradient-to-r from-primary/5 to-conversion-accent/5 rounded-2xl p-8 mb-12">
      <div className="text-center mb-8">
        <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Icon name="Award" size={16} />
          <span>Featured Project</span>
        </div>
        <h2 className="text-3xl font-accent font-semibold text-text-primary mb-2">
          {project?.title}
        </h2>
        <p className="text-text-secondary max-w-2xl mx-auto">
          {project?.description}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Image Gallery */}
        <div className="relative">
          <div className="relative rounded-2xl overflow-hidden shadow-brand-lg">
            <Image
              src={project?.gallery?.[activeImage]}
              alt={`${project?.title} - Image ${activeImage + 1}`}
              className="w-full h-96 object-cover"
            />
            
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-surface/90 backdrop-blur-sm rounded-full p-3 hover:bg-surface transition-all duration-200 shadow-brand"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-surface/90 backdrop-blur-sm rounded-full p-3 hover:bg-surface transition-all duration-200 shadow-brand"
            >
              <Icon name="ChevronRight" size={20} />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
              <div className="flex space-x-2">
                {project?.gallery?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === activeImage 
                        ? 'bg-white shadow-sm' 
                        : 'bg-white/50 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4">
              <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                {project?.category}
              </span>
            </div>
          </div>

          {/* Thumbnail Strip */}
          <div className="flex space-x-2 mt-4 overflow-x-auto pb-2">
            {project?.gallery?.slice(0, 5)?.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(index)}
                className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden transition-all duration-200 ${
                  index === activeImage 
                    ? 'ring-2 ring-primary shadow-sm' 
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Project Details */}
        <div className="space-y-6">
          {/* Key Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface rounded-xl p-4 shadow-brand">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Maximize" size={20} className="text-primary" />
                <span className="text-sm font-medium text-text-secondary">Area</span>
              </div>
              <p className="text-2xl font-semibold text-text-primary">
                {project?.area}
              </p>
              <p className="text-sm text-text-secondary">Square Feet</p>
            </div>
            
            <div className="bg-surface rounded-xl p-4 shadow-brand">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Calendar" size={20} className="text-primary" />
                <span className="text-sm font-medium text-text-secondary">Timeline</span>
              </div>
              <p className="text-2xl font-semibold text-text-primary">
                {project?.timeline}
              </p>
              <p className="text-sm text-text-secondary">Completion</p>
            </div>
          </div>

          {/* Challenge & Solution */}
          <div className="bg-surface rounded-xl p-6 shadow-brand">
            <h3 className="text-lg font-semibold text-text-primary mb-3">
              The Challenge
            </h3>
            <p className="text-text-secondary mb-4 leading-relaxed">
              {project?.challenge}
            </p>
            
            <h3 className="text-lg font-semibold text-text-primary mb-3">
              Our Solution
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {project?.solution}
            </p>
          </div>

          {/* Architect Info */}
          <div className="bg-surface rounded-xl p-6 shadow-brand">
            <div className="flex items-center space-x-4 mb-4">
              <Image
                src={project?.architect?.avatar}
                alt={project?.architect?.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h4 className="font-semibold text-text-primary">
                  {project?.architect?.name}
                </h4>
                <p className="text-sm text-text-secondary">
                  {project?.architect?.role} • {project?.architect?.company}
                </p>
              </div>
            </div>
            <blockquote className="text-text-secondary italic">
              "{project?.architect?.quote}"
            </blockquote>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="default"
              iconName="Eye"
              iconPosition="left"
              iconSize={16}
              onClick={() => onViewDetails(project)}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              View Full Case Study
            </Button>
            <Button
              variant="outline"
              iconName="Download"
              iconPosition="left"
              iconSize={16}
              className="flex-1 hover:bg-primary hover:text-white hover:border-primary"
            >
              Download Specs
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProject;