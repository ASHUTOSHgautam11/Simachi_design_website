import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterSidebar = ({ filters, onFilterChange, onClearFilters, isOpen, onToggle }) => {
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    colorFamily: true,
    texture: true,
    durability: true,
    application: true,
    price: true,
    features: true
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev?.[section]
    }));
  };

  const handleFilterChange = (filterType, value, checked) => {
    onFilterChange(filterType, value, checked);
  };

  const filterSections = [
    {
      key: 'category',
      title: 'Product Category',
      icon: 'Grid3X3',
      options: [
        { value: 'carpet-tiles', label: 'Carpet Tiles', count: 156 },
        { value: 'luxury-vinyl', label: 'Luxury Vinyl', count: 89 },
        { value: 'hardwood', label: 'Hardwood', count: 67 },
        { value: 'laminate', label: 'Laminate', count: 45 },
        { value: 'stone-tiles', label: 'Stone Tiles', count: 34 }
      ]
    },
    {
      key: 'colorFamily',
      title: 'Color Family',
      icon: 'Palette',
      options: [
        { value: 'neutral', label: 'Neutral Tones', count: 98, color: '#F5F2E8' },
        { value: 'warm', label: 'Warm Colors', count: 76, color: '#C65D00' },
        { value: 'cool', label: 'Cool Colors', count: 54, color: '#7A8471' },
        { value: 'dark', label: 'Dark Shades', count: 43, color: '#2C2C2C' },
        { value: 'light', label: 'Light Tones', count: 67, color: '#FFFFFF' }
      ]
    },
    {
      key: 'texture',
      title: 'Texture Type',
      icon: 'Layers',
      options: [
        { value: 'smooth', label: 'Smooth Finish', count: 87 },
        { value: 'textured', label: 'Textured Surface', count: 65 },
        { value: 'embossed', label: 'Embossed Pattern', count: 43 },
        { value: 'brushed', label: 'Brushed Finish', count: 32 },
        { value: 'distressed', label: 'Distressed Look', count: 28 }
      ]
    },
    {
      key: 'durability',
      title: 'Durability Rating',
      icon: 'Shield',
      options: [
        { value: 'class-33', label: 'Class 33 (Heavy Commercial)', count: 45 },
        { value: 'class-32', label: 'Class 32 (Commercial)', count: 67 },
        { value: 'class-31', label: 'Class 31 (Light Commercial)', count: 89 },
        { value: 'class-23', label: 'Class 23 (Heavy Residential)', count: 76 },
        { value: 'class-22', label: 'Class 22 (Residential)', count: 54 }
      ]
    },
    {
      key: 'application',
      title: 'Application Type',
      icon: 'Building',
      options: [
        { value: 'residential', label: 'Residential', count: 156 },
        { value: 'commercial', label: 'Commercial', count: 134 },
        { value: 'hospitality', label: 'Hospitality', count: 78 },
        { value: 'healthcare', label: 'Healthcare', count: 45 },
        { value: 'education', label: 'Education', count: 67 }
      ]
    },
    {
      key: 'features',
      title: 'Special Features',
      icon: 'Star',
      options: [
        { value: 'waterproof', label: 'Waterproof', count: 89 },
        { value: 'eco-friendly', label: 'Eco-Friendly', count: 76 },
        { value: 'anti-slip', label: 'Anti-Slip', count: 65 },
        { value: 'sound-absorbing', label: 'Sound Absorbing', count: 54 },
        { value: 'stain-resistant', label: 'Stain Resistant', count: 98 }
      ]
    }
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 lg:z-auto
        w-80 bg-surface border-r border-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}>
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-4 z-10">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-text-primary flex items-center gap-2">
              <Icon name="Filter" size={20} />
              Filters
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-text-secondary hover:text-text-primary"
              >
                Clear All
              </Button>
              <button
                onClick={onToggle}
                className="lg:hidden p-1 hover:bg-muted rounded-md transition-colors"
              >
                <Icon name="X" size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Search Filter */}
        <div className="p-4 border-b border-border">
          <Input
            type="search"
            placeholder="Search products..."
            value={filters?.search || ''}
            onChange={(e) => handleFilterChange('search', e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Price Range */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-text-primary flex items-center gap-2">
              <Icon name="IndianRupee" size={16} />
              Price Range (per sq ft)
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={filters?.priceMin || ''}
              onChange={(e) => handleFilterChange('priceMin', e?.target?.value)}
            />
            <Input
              type="number"
              placeholder="Max"
              value={filters?.priceMax || ''}
              onChange={(e) => handleFilterChange('priceMax', e?.target?.value)}
            />
          </div>
        </div>

        {/* Filter Sections */}
        <div className="pb-4">
          {filterSections?.map((section) => (
            <div key={section?.key} className="border-b border-border">
              <button
                onClick={() => toggleSection(section?.key)}
                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-text-primary flex items-center gap-2">
                  <Icon name={section?.icon} size={16} />
                  {section?.title}
                </span>
                <Icon 
                  name={expandedSections?.[section?.key] ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                />
              </button>
              
              {expandedSections?.[section?.key] && (
                <div className="px-4 pb-4 space-y-2">
                  {section?.options?.map((option) => (
                    <div key={option?.value} className="flex items-center justify-between">
                      <Checkbox
                        label={
                          <div className="flex items-center gap-2">
                            {option?.color && (
                              <div 
                                className="w-3 h-3 rounded-full border border-border"
                                style={{ backgroundColor: option?.color }}
                              />
                            )}
                            <span className="text-sm">{option?.label}</span>
                          </div>
                        }
                        checked={filters?.[section?.key]?.includes(option?.value) || false}
                        onChange={(e) => handleFilterChange(section?.key, option?.value, e?.target?.checked)}
                      />
                      <span className="text-xs text-text-secondary">
                        ({option?.count})
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;