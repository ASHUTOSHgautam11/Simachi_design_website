import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SimilarProjects = ({ projects, onViewProject }) => {
  return (
    <div className="bg-card rounded-xl shadow-brand p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-semibold text-text-primary mb-2">
            Similar Projects
          </h3>
          <p className="text-text-secondary">
            Discover more inspiring transformations
          </p>
        </div>
        <Button
          variant="outline"
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={16}
          className="hover:bg-primary hover:text-white hover:border-primary"
        >
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project) => (
          <div
            key={project?.id}
            className="group cursor-pointer"
            onClick={() => onViewProject(project)}
          >
            <div className="relative rounded-xl overflow-hidden mb-4">
              <Image
                src={project?.image}
                alt={project?.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Category Badge */}
              <div className="absolute top-3 left-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  project?.category === 'Residential' ? 'bg-accent/90 text-white' :
                  project?.category === 'Commercial' ? 'bg-primary/90 text-white' :
                  project?.category === 'Hospitality'? 'bg-conversion-accent/90 text-white' : 'bg-secondary/90 text-white'
                }`}>
                  {project?.category}
                </span>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-surface/90 backdrop-blur-sm rounded-full p-3">
                  <Icon name="Eye" size={20} className="text-primary" />
                </div>
              </div>

              {/* Area Badge */}
              <div className="absolute top-3 right-3">
                <div className="bg-surface/90 backdrop-blur-sm rounded-lg px-2 py-1">
                  <span className="text-xs font-medium text-text-primary">
                    {project?.area} sq ft
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-200 line-clamp-1">
                {project?.title}
              </h4>
              
              <p className="text-sm text-text-secondary line-clamp-2">
                {project?.description}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs text-text-secondary">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span>{project?.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Calendar" size={12} />
                    <span>{project?.timeline}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-1 text-cta-gold">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={12} className="fill-current" />
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <Image
                  src={project?.architect?.avatar}
                  alt={project?.architect?.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-medium text-text-primary">
                    {project?.architect?.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Load More Button */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          iconName="Plus"
          iconPosition="left"
          iconSize={16}
          className="hover:bg-primary hover:text-white hover:border-primary"
        >
          Load More Projects
        </Button>
      </div>
    </div>
  );
};

export default SimilarProjects;