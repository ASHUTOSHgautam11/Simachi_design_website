import React from 'react';
import ProductCard from './ProductCard';
import Icon from '../../../components/AppIcon';

const ProductGrid = ({ 
  products, 
  loading, 
  onCompare, 
  onViewDetails, 
  onAddToCart, 
  compareList,
  viewMode = 'grid' 
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(9)]?.map((_, index) => (
          <div key={index} className="bg-surface rounded-xl shadow-brand animate-pulse">
            <div className="h-64 bg-muted rounded-t-xl" />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-muted rounded w-3/4" />
              <div className="h-3 bg-muted rounded w-full" />
              <div className="h-3 bg-muted rounded w-2/3" />
              <div className="flex justify-between items-center">
                <div className="h-6 bg-muted rounded w-20" />
                <div className="h-8 bg-muted rounded w-24" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products?.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
          <Icon name="Search" size={24} className="text-text-secondary" />
        </div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          No products found
        </h3>
        <p className="text-text-secondary max-w-md">
          We couldn't find any products matching your current filters. 
          Try adjusting your search criteria or clearing some filters.
        </p>
      </div>
    );
  }

  const gridClasses = {
    grid: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6',
    list: 'space-y-4'
  };

  return (
    <div className={gridClasses?.[viewMode]}>
      {products?.map((product) => (
        <ProductCard
          key={product?.id}
          product={product}
          onCompare={onCompare}
          onViewDetails={onViewDetails}
          onAddToCart={onAddToCart}
          isComparing={compareList?.some(item => item?.id === product?.id)}
        />
      ))}
    </div>
  );
};

export default ProductGrid;