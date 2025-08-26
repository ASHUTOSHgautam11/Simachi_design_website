import React from 'react';

import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectCard = ({ project, onViewDetails }) => {
  return (
    <div className="bg-card rounded-xl shadow-brand hover:shadow-brand-lg transition-all duration-300 overflow-hidden group hover-lift">
      <div className="relative overflow-hidden">
        <Image
          src={project?.image}
          alt={project?.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${
            project?.category === 'Residential' ? 'bg-accent/20 text-accent' :
            project?.category === 'Commercial' ? 'bg-primary/20 text-primary' :
            project?.category === 'Hospitality'? 'bg-conversion-accent/20 text-conversion-accent' : 'bg-secondary/20 text-secondary'
          }`}>
            {project?.category}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-surface/90 backdrop-blur-sm rounded-lg px-2 py-1">
            <span className="text-xs font-medium text-text-primary">
              {project?.area} sq ft
            </span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-semibold text-text-primary group-hover:text-primary transition-colors duration-200">
            {project?.title}
          </h3>
          <div className="flex items-center space-x-1 text-cta-gold">
            {[...Array(5)]?.map((_, i) => (
              <Icon key={i} name="Star" size={14} className="fill-current" />
            ))}
          </div>
        </div>
        
        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {project?.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-xs text-text-secondary">
            <div className="flex items-center space-x-1">
              <Icon name="Calendar" size={12} />
              <span>{project?.timeline}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={12} />
              <span>{project?.location}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src={project?.architect?.avatar}
              alt={project?.architect?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div>
              <p className="text-xs font-medium text-text-primary">
                {project?.architect?.name}
              </p>
              <p className="text-xs text-text-secondary">
                {project?.architect?.role}
              </p>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={14}
            onClick={() => onViewDetails(project)}
            className="hover:bg-primary hover:text-white hover:border-primary"
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;