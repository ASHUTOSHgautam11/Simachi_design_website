import React from 'react';
import Icon from '../../../components/AppIcon';

const ViewModeToggle = ({ viewMode, onViewModeChange }) => {
  const modes = [
    { value: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="flex items-center bg-muted rounded-lg p-1">
      {modes?.map((mode) => (
        <button
          key={mode?.value}
          onClick={() => onViewModeChange(mode?.value)}
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
            viewMode === mode?.value
              ? 'bg-surface text-text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
          }`}
          title={mode?.label}
        >
          <Icon name={mode?.icon} size={16} />
          <span className="hidden sm:inline">{mode?.label}</span>
        </button>
      ))}
    </div>
  );
};

export default ViewModeToggle;