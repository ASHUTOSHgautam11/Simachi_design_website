import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ProductDiscoverySection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filterCategories = [
    { id: 'all', name: 'All Products', icon: 'Grid3X3' },
    { id: 'commercial', name: 'Commercial', icon: 'Building' },
    { id: 'residential', name: 'Residential', icon: 'Home' },
    { id: 'hospitality', name: 'Hospitality', icon: 'Hotel' },
    { id: 'healthcare', name: 'Healthcare', icon: 'Heart' }
  ];

  const products = [
    {
      id: 1,
      name: "Urban Texture Pro",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      texture: "Textured",
      colors: ["#8B4513", "#A0522D", "#CD853F", "#DEB887"],
      pattern: "Geometric",
      application: "High Traffic Areas",
      sustainability: "100% Recyclable",
      price: "₹450/sq ft",
      features: ["Stain Resistant", "Sound Absorption", "Easy Installation"]
    },
    {
      id: 2,
      name: "Comfort Weave",
      category: "residential",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
      texture: "Soft Loop",
      colors: ["#F5F5DC", "#E6E6FA", "#D3D3D3", "#C0C0C0"],
      pattern: "Solid",
      application: "Living Spaces",
      sustainability: "Low VOC",
      price: "₹320/sq ft",
      features: ["Comfort Plus", "Fade Resistant", "Pet Friendly"]
    },
    {
      id: 3,
      name: "Luxury Plank Elite",
      category: "hospitality",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop",
      texture: "Wood Look",
      colors: ["#8B4513", "#A0522D", "#654321", "#D2691E"],
      pattern: "Plank",
      application: "Premium Spaces",
      sustainability: "Carbon Neutral",
      price: "₹680/sq ft",
      features: ["Waterproof", "Scratch Resistant", "Premium Finish"]
    },
    {
      id: 4,
      name: "Healthcare Shield",
      category: "healthcare",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop",
      texture: "Smooth",
      colors: ["#E0E0E0", "#F0F8FF", "#F5F5F5", "#FFFFFF"],
      pattern: "Solid",
      application: "Medical Facilities",
      sustainability: "Antimicrobial",
      price: "₹520/sq ft",
      features: ["Antimicrobial", "Easy Clean", "Slip Resistant"]
    },
    {
      id: 5,
      name: "Executive Collection",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=400&h=300&fit=crop",
      texture: "Cut Pile",
      colors: ["#2F4F4F", "#708090", "#778899", "#B0C4DE"],
      pattern: "Striped",
      application: "Office Spaces",
      sustainability: "GreenGuard Certified",
      price: "₹580/sq ft",
      features: ["Professional Grade", "Static Control", "Modular Design"]
    },
    {
      id: 6,
      name: "Cozy Home Plus",
      category: "residential",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      texture: "Plush",
      colors: ["#DDA0DD", "#E6E6FA", "#F0E68C", "#FFE4E1"],
      pattern: "Textured",
      application: "Bedrooms",
      sustainability: "Eco-Friendly",
      price: "₹380/sq ft",
      features: ["Ultra Soft", "Thermal Insulation", "Hypoallergenic"]
    }
  ];

  const filteredProducts = activeFilter === 'all' 
    ? products 
    : products?.filter(product => product?.category === activeFilter);

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Palette" size={16} />
            <span>Interactive Product Discovery</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-accent font-bold text-text-primary mb-6">
            Find Your Perfect
            <span className="block text-primary">Flooring Solution</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Explore our comprehensive range of carpet tiles through advanced filtering and AR visualization. 
            Every product is designed to meet specific needs and exceed expectations.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filterCategories?.map((category) => (
            <button
              key={category?.id}
              onClick={() => setActiveFilter(category?.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === category?.id
                  ? 'bg-primary text-white shadow-brand'
                  : 'bg-muted text-text-secondary hover:bg-primary/10 hover:text-primary'
              }`}
            >
              <Icon name={category?.icon} size={16} />
              <span>{category?.name}</span>
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProducts?.map((product) => (
            <div
              key={product?.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-brand hover:shadow-brand-lg transition-all duration-300 hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={product?.image}
                  alt={product?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-text-primary">
                  {product?.price}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex space-x-1">
                    {product?.colors?.map((color, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-text-primary">{product?.name}</h3>
                  <div className="flex items-center space-x-1 text-accent">
                    <Icon name="Leaf" size={16} />
                    <span className="text-xs font-medium">Eco</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Texture:</span>
                    <span className="text-text-primary font-medium">{product?.texture}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Pattern:</span>
                    <span className="text-text-primary font-medium">{product?.pattern}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Application:</span>
                    <span className="text-text-primary font-medium">{product?.application}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {product?.features?.slice(0, 2)?.map((feature, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                  {product?.features?.length > 2 && (
                    <span className="px-2 py-1 bg-muted text-text-secondary text-xs rounded-full">
                      +{product?.features?.length - 2} more
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Eye"
                    iconPosition="left"
                    className="flex-1"
                    onClick={() => setSelectedProduct(product)}
                  >
                    AR View
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    iconName="ShoppingCart"
                    iconPosition="left"
                    className="flex-1"
                  >
                    Sample
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            iconName="ArrowRight"
            iconPosition="right"
            onClick={() => window.location.href = '/product-catalog'}
          >
            View Complete Catalog
          </Button>
        </div>
      </div>
      {/* AR Preview Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-semibold text-text-primary">AR Preview</h3>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              <div className="bg-gradient-to-br from-muted to-background rounded-xl p-8 text-center mb-6">
                <Icon name="Smartphone" size={48} className="text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-text-primary mb-2">
                  AR Visualization Coming Soon
                </h4>
                <p className="text-text-secondary mb-4">
                  Experience {selectedProduct?.name} in your space with our upcoming AR feature.
                </p>
                <Button variant="default" iconName="Bell" iconPosition="left">
                  Notify When Available
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Image
                    src={selectedProduct?.image}
                    alt={selectedProduct?.name}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-text-primary">
                    {selectedProduct?.name}
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Price:</span>
                      <span className="font-medium text-primary">{selectedProduct?.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-secondary">Sustainability:</span>
                      <span className="font-medium">{selectedProduct?.sustainability}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {selectedProduct?.features?.map((feature, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductDiscoverySection;