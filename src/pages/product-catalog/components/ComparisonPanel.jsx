import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparisonPanel = ({ compareList, onRemove, onClear, onCompare, isOpen, onToggle }) => {
  if (compareList?.length === 0) return null;

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}
      {/* Comparison Panel */}
      <div className={`
        fixed lg:static bottom-0 left-0 right-0 z-50 lg:z-auto
        bg-surface border-t lg:border-t-0 lg:border-l border-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-y-0' : 'translate-y-full lg:translate-y-0'}
        lg:w-80 max-h-96 lg:max-h-full overflow-y-auto
      `}>
        {/* Header */}
        <div className="sticky top-0 bg-surface border-b border-border p-4 z-10">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-text-primary flex items-center gap-2">
              <Icon name="GitCompare" size={18} />
              Compare ({compareList?.length}/4)
            </h3>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onClear}
                className="text-text-secondary hover:text-text-primary"
              >
                Clear All
              </Button>
              <button
                onClick={onToggle}
                className="lg:hidden p-1 hover:bg-muted rounded-md transition-colors"
              >
                <Icon name="X" size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Compare Items */}
        <div className="p-4 space-y-3">
          {compareList?.map((product) => (
            <div key={product?.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="relative">
                <Image
                  src={product?.images?.[0]}
                  alt={product?.name}
                  className="w-12 h-12 object-cover rounded-md"
                />
                <button
                  onClick={() => onRemove(product?.id)}
                  className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs hover:bg-destructive/90 transition-colors"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-text-primary truncate">
                  {product?.name}
                </h4>
                <p className="text-xs text-text-secondary">
                  ₹{product?.pricePerSqFt}/sq ft
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compare Button */}
        {compareList?.length >= 2 && (
          <div className="sticky bottom-0 bg-surface border-t border-border p-4">
            <Button
              variant="default"
              fullWidth
              onClick={onCompare}
              iconName="GitCompare"
              iconPosition="left"
              iconSize={16}
            >
              Compare Products
            </Button>
          </div>
        )}

        {/* Help Text */}
        {compareList?.length < 2 && (
          <div className="p-4 text-center">
            <p className="text-sm text-text-secondary">
              Add at least 2 products to compare
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default ComparisonPanel;