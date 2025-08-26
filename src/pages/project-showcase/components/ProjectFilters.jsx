import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProjectFilters = ({ 
  activeCategory, 
  onCategoryChange, 
  activeSort, 
  onSortChange,
  searchTerm,
  onSearchChange,
  onClearFilters 
}) => {
  const categories = [
    { id: 'all', name: 'All Projects', icon: 'Grid3X3' },
    { id: 'residential', name: 'Residential', icon: 'Home' },
    { id: 'commercial', name: 'Commercial', icon: 'Building' },
    { id: 'hospitality', name: 'Hospitality', icon: 'Coffee' },
    { id: 'institutional', name: 'Institutional', icon: 'GraduationCap' }
  ];

  const sortOptions = [
    { id: 'recent', name: 'Most Recent', icon: 'Clock' },
    { id: 'area', name: 'Area Size', icon: 'Maximize' },
    { id: 'rating', name: 'Highest Rated', icon: 'Star' },
    { id: 'timeline', name: 'Timeline', icon: 'Calendar' }
  ];

  return (
    <div className="bg-card rounded-xl shadow-brand p-6 mb-8">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Icon 
            name="Search" 
            size={20} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
          />
          <input
            type="text"
            placeholder="Search projects by name, location, or architect..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e?.target?.value)}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-colors duration-200"
          />
        </div>
      </div>
      {/* Category Filters */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-text-primary mb-3">Project Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => onCategoryChange(category?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeCategory === category?.id
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-text-primary mb-3">Sort By</h3>
          <div className="flex flex-wrap gap-2">
            {sortOptions?.map((option) => (
              <button
                key={option?.id}
                onClick={() => onSortChange(option?.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  activeSort === option?.id
                    ? 'bg-accent text-white' :'bg-muted text-text-secondary hover:bg-accent/10 hover:text-accent'
                }`}
              >
                <Icon name={option?.icon} size={14} />
                <span>{option?.name}</span>
              </button>
            ))}
          </div>
        </div>

        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={16}
          onClick={onClearFilters}
          className="text-text-secondary hover:text-primary"
        >
          Clear Filters
        </Button>
      </div>
    </div>
  );
};

export default ProjectFilters;