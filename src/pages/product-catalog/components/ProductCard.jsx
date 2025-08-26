import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onCompare, onViewDetails, onAddToCart, isComparing }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageNavigation = (direction) => {
    if (direction === 'next') {
      setCurrentImageIndex((prev) => 
        prev === product?.images?.length - 1 ? 0 : prev + 1
      );
    } else {
      setCurrentImageIndex((prev) => 
        prev === 0 ? product?.images?.length - 1 : prev - 1
      );
    }
  };

  return (
    <div 
      className="bg-surface rounded-xl shadow-brand hover:shadow-brand-lg transition-all duration-300 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={product?.images?.[currentImageIndex]}
          alt={product?.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Image Navigation */}
        {product?.images?.length > 1 && (
          <>
            <button
              onClick={() => handleImageNavigation('prev')}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <Icon name="ChevronLeft" size={16} />
            </button>
            <button
              onClick={() => handleImageNavigation('next')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <Icon name="ChevronRight" size={16} />
            </button>
          </>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product?.isNew && (
            <span className="bg-success text-success-foreground px-2 py-1 rounded-md text-xs font-medium">
              New
            </span>
          )}
          {product?.isBestSeller && (
            <span className="bg-conversion-accent text-white px-2 py-1 rounded-md text-xs font-medium">
              Best Seller
            </span>
          )}
          {product?.isEcoFriendly && (
            <span className="bg-trust-builder text-white px-2 py-1 rounded-md text-xs font-medium">
              Eco-Friendly
            </span>
          )}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            onClick={() => onCompare(product)}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
              isComparing 
                ? 'bg-primary text-primary-foreground' 
                : 'bg-surface/80 backdrop-blur-sm text-text-primary hover:bg-primary hover:text-primary-foreground'
            }`}
          >
            <Icon name="GitCompare" size={16} />
          </button>
          <button className="w-8 h-8 bg-surface/80 backdrop-blur-sm rounded-full flex items-center justify-center text-text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200">
            <Icon name="Heart" size={16} />
          </button>
        </div>

        {/* Image Indicators */}
        {product?.images?.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {product?.images?.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentImageIndex 
                    ? 'bg-primary' :'bg-surface/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>
      {/* Content Section */}
      <div className="p-4">
        {/* Product Info */}
        <div className="mb-3">
          <h3 className="font-semibold text-text-primary mb-1 line-clamp-1">
            {product?.name}
          </h3>
          <p className="text-sm text-text-secondary mb-2 line-clamp-2">
            {product?.description}
          </p>
          
          {/* Specifications */}
          <div className="flex flex-wrap gap-2 mb-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs">
              <Icon name="Layers" size={12} />
              {product?.thickness}mm
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs">
              <Icon name="Palette" size={12} />
              {product?.colorFamily}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-muted rounded-md text-xs">
              <Icon name="Shield" size={12} />
              Class {product?.durabilityRating}
            </span>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-semibold text-text-primary">
              ₹{product?.pricePerSqFt}/sq ft
            </span>
            {product?.originalPrice && (
              <span className="text-sm text-text-secondary line-through ml-2">
                ₹{product?.originalPrice}
              </span>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(product)}
            >
              View Details
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="ShoppingCart"
              iconPosition="left"
              iconSize={14}
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;