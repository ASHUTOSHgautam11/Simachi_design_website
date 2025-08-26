import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import FilterSidebar from './components/FilterSidebar';
import ProductGrid from './components/ProductGrid';
import ComparisonPanel from './components/ComparisonPanel';
import SortDropdown from './components/SortDropdown';
import ViewModeToggle from './components/ViewModeToggle';
import ARVisualizationModal from './components/ARVisualizationModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ProductCatalog = () => {
  const [filters, setFilters] = useState({
    search: '',
    category: [],
    colorFamily: [],
    texture: [],
    durability: [],
    application: [],
    features: [],
    priceMin: '',
    priceMax: ''
  });
  
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
  const [compareList, setCompareList] = useState([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [arModal, setArModal] = useState({ isOpen: false, product: null });

  // Mock product data
  const mockProducts = [
    {
      id: 1,
      name: "Premium Carpet Tiles - Charcoal Grey",
      description: "High-performance carpet tiles with superior durability and stain resistance. Perfect for commercial and residential applications.",
      images: [
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg",
        "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg",
        "https://images.pexels.com/photos/1571452/pexels-photo-1571452.jpeg"
      ],
      pricePerSqFt: 450,
      originalPrice: 520,
      thickness: 6.5,
      colorFamily: "dark",
      texture: "textured",
      durabilityRating: "33",
      application: ["commercial", "residential"],
      features: ["stain-resistant", "sound-absorbing"],
      isNew: false,
      isBestSeller: true,
      isEcoFriendly: false,
      category: "carpet-tiles"
    },
    {
      id: 2,
      name: "Luxury Vinyl Plank - Natural Oak",
      description: "Waterproof luxury vinyl planks with authentic wood grain texture and click-lock installation system.",
      images: [
        "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg",
        "https://images.pexels.com/photos/1571467/pexels-photo-1571467.jpeg"
      ],
      pricePerSqFt: 380,
      thickness: 5.0,
      colorFamily: "warm",
      texture: "smooth",
      durabilityRating: "32",
      application: ["residential", "commercial"],
      features: ["waterproof", "anti-slip"],
      isNew: true,
      isBestSeller: false,
      isEcoFriendly: true,
      category: "luxury-vinyl"
    },
    {
      id: 3,
      name: "Engineered Hardwood - Walnut",
      description: "Premium engineered hardwood with rich walnut finish and superior stability for long-lasting beauty.",
      images: [
        "https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg",
        "https://images.pexels.com/photos/1571470/pexels-photo-1571470.jpeg"
      ],
      pricePerSqFt: 680,
      thickness: 12.0,
      colorFamily: "dark",
      texture: "brushed",
      durabilityRating: "31",
      application: ["residential"],
      features: ["eco-friendly", "sound-absorbing"],
      isNew: false,
      isBestSeller: false,
      isEcoFriendly: true,
      category: "hardwood"
    },
    {
      id: 4,
      name: "Stone Look Tiles - Marble Effect",
      description: "Porcelain tiles with realistic marble patterns, perfect for high-traffic areas with elegant aesthetics.",
      images: [
        "https://images.pexels.com/photos/1571473/pexels-photo-1571473.jpeg",
        "https://images.pexels.com/photos/1571472/pexels-photo-1571472.jpeg"
      ],
      pricePerSqFt: 520,
      thickness: 8.0,
      colorFamily: "light",
      texture: "smooth",
      durabilityRating: "33",
      application: ["commercial", "hospitality"],
      features: ["waterproof", "stain-resistant"],
      isNew: false,
      isBestSeller: true,
      isEcoFriendly: false,
      category: "stone-tiles"
    },
    {
      id: 5,
      name: "Eco-Friendly Bamboo Flooring",
      description: "Sustainable bamboo flooring with natural grain patterns and excellent durability for eco-conscious spaces.",
      images: [
        "https://images.pexels.com/photos/1571475/pexels-photo-1571475.jpeg",
        "https://images.pexels.com/photos/1571474/pexels-photo-1571474.jpeg"
      ],
      pricePerSqFt: 420,
      thickness: 10.0,
      colorFamily: "neutral",
      texture: "smooth",
      durabilityRating: "23",
      application: ["residential"],
      features: ["eco-friendly", "anti-slip"],
      isNew: true,
      isBestSeller: false,
      isEcoFriendly: true,
      category: "hardwood"
    },
    {
      id: 6,
      name: "Commercial Carpet Tiles - Blue Pattern",
      description: "Durable commercial-grade carpet tiles with modern geometric patterns for office and retail spaces.",
      images: [
        "https://images.pexels.com/photos/1571477/pexels-photo-1571477.jpeg",
        "https://images.pexels.com/photos/1571476/pexels-photo-1571476.jpeg"
      ],
      pricePerSqFt: 390,
      thickness: 7.0,
      colorFamily: "cool",
      texture: "embossed",
      durabilityRating: "33",
      application: ["commercial", "education"],
      features: ["sound-absorbing", "stain-resistant"],
      isNew: false,
      isBestSeller: false,
      isEcoFriendly: false,
      category: "carpet-tiles"
    }
  ];

  const [filteredProducts, setFilteredProducts] = useState(mockProducts);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...mockProducts];

    // Apply filters
    if (filters?.search) {
      filtered = filtered?.filter(product =>
        product?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        product?.description?.toLowerCase()?.includes(filters?.search?.toLowerCase())
      );
    }

    Object.keys(filters)?.forEach(filterKey => {
      if (filterKey === 'search' || filterKey === 'priceMin' || filterKey === 'priceMax') return;
      
      if (filters?.[filterKey]?.length > 0) {
        filtered = filtered?.filter(product => {
          if (filterKey === 'application' || filterKey === 'features') {
            return filters?.[filterKey]?.some(value => product?.[filterKey]?.includes(value));
          }
          return filters?.[filterKey]?.includes(product?.[filterKey]);
        });
      }
    });

    // Price range filter
    if (filters?.priceMin) {
      filtered = filtered?.filter(product => product?.pricePerSqFt >= parseInt(filters?.priceMin));
    }
    if (filters?.priceMax) {
      filtered = filtered?.filter(product => product?.pricePerSqFt <= parseInt(filters?.priceMax));
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        filtered?.sort((a, b) => a?.pricePerSqFt - b?.pricePerSqFt);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.pricePerSqFt - a?.pricePerSqFt);
        break;
      case 'name-asc':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'name-desc':
        filtered?.sort((a, b) => b?.name?.localeCompare(a?.name));
        break;
      case 'newest':
        filtered?.sort((a, b) => (b?.isNew ? 1 : 0) - (a?.isNew ? 1 : 0));
        break;
      case 'rating':
        filtered?.sort((a, b) => (b?.isBestSeller ? 1 : 0) - (a?.isBestSeller ? 1 : 0));
        break;
      default:
        // Relevance - keep original order but prioritize best sellers
        filtered?.sort((a, b) => (b?.isBestSeller ? 1 : 0) - (a?.isBestSeller ? 1 : 0));
    }

    setFilteredProducts(filtered);
  }, [filters, sortBy]);

  const handleFilterChange = (filterType, value, checked) => {
    if (filterType === 'search' || filterType === 'priceMin' || filterType === 'priceMax') {
      setFilters(prev => ({
        ...prev,
        [filterType]: value
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        [filterType]: checked
          ? [...prev?.[filterType], value]
          : prev?.[filterType]?.filter(item => item !== value)
      }));
    }
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      category: [],
      colorFamily: [],
      texture: [],
      durability: [],
      application: [],
      features: [],
      priceMin: '',
      priceMax: ''
    });
  };

  const handleCompare = (product) => {
    if (compareList?.find(item => item?.id === product?.id)) {
      setCompareList(prev => prev?.filter(item => item?.id !== product?.id));
    } else if (compareList?.length < 4) {
      setCompareList(prev => [...prev, product]);
    }
  };

  const handleRemoveFromCompare = (productId) => {
    setCompareList(prev => prev?.filter(item => item?.id !== productId));
  };

  const handleClearCompare = () => {
    setCompareList([]);
  };

  const handleViewDetails = (product) => {
    // Navigate to product detail page
    console.log('View details for:', product?.name);
  };

  const handleAddToCart = (product) => {
    console.log('Add to cart:', product?.name);
  };

  const handleARVisualization = (product) => {
    setArModal({ isOpen: true, product });
  };

  const handleCompareProducts = () => {
    console.log('Compare products:', compareList);
    // Navigate to comparison page
  };

  return (
    <>
      <Helmet>
        <title>Product Catalog - Premium Flooring Solutions | Simachi Designs</title>
        <meta name="description" content="Explore our comprehensive collection of premium flooring solutions including carpet tiles, luxury vinyl, hardwood, and stone tiles. Advanced filtering, AR visualization, and expert guidance." />
        <meta name="keywords" content="flooring, carpet tiles, luxury vinyl, hardwood, stone tiles, commercial flooring, residential flooring" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Main Content */}
        <div className="pt-16">
          <div className="flex">
            {/* Filter Sidebar */}
            <FilterSidebar
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              isOpen={isFilterOpen}
              onToggle={() => setIsFilterOpen(!isFilterOpen)}
            />

            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {/* Header Section */}
              <div className="bg-surface border-b border-border">
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold text-text-primary mb-2">
                        Product Catalog
                      </h1>
                      <p className="text-text-secondary">
                        Discover our premium collection of flooring solutions
                      </p>
                    </div>
                    
                    {/* Mobile Search */}
                    <div className="lg:hidden">
                      <Input
                        type="search"
                        placeholder="Search products..."
                        value={filters?.search}
                        onChange={(e) => handleFilterChange('search', e?.target?.value)}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Toolbar */}
              <div className="bg-surface border-b border-border p-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsFilterOpen(!isFilterOpen)}
                      iconName="Filter"
                      iconPosition="left"
                      iconSize={16}
                      className="lg:hidden"
                    >
                      Filters
                    </Button>
                    
                    <div className="text-sm text-text-secondary">
                      {filteredProducts?.length} products found
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <SortDropdown
                      sortBy={sortBy}
                      onSortChange={setSortBy}
                    />
                    
                    <ViewModeToggle
                      viewMode={viewMode}
                      onViewModeChange={setViewMode}
                    />

                    {compareList?.length > 0 && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setIsCompareOpen(!isCompareOpen)}
                        iconName="GitCompare"
                        iconPosition="left"
                        iconSize={16}
                        className="lg:hidden"
                      >
                        Compare ({compareList?.length})
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Products Grid */}
              <div className="p-6">
                <ProductGrid
                  products={filteredProducts}
                  loading={loading}
                  onCompare={handleCompare}
                  onViewDetails={handleViewDetails}
                  onAddToCart={handleAddToCart}
                  compareList={compareList}
                  viewMode={viewMode}
                />
              </div>

              {/* Load More Button */}
              {filteredProducts?.length > 0 && (
                <div className="p-6 text-center border-t border-border">
                  <Button
                    variant="outline"
                    iconName="ChevronDown"
                    iconPosition="right"
                    iconSize={16}
                  >
                    Load More Products
                  </Button>
                </div>
              )}
            </div>

            {/* Comparison Panel */}
            <ComparisonPanel
              compareList={compareList}
              onRemove={handleRemoveFromCompare}
              onClear={handleClearCompare}
              onCompare={handleCompareProducts}
              isOpen={isCompareOpen}
              onToggle={() => setIsCompareOpen(!isCompareOpen)}
            />
          </div>
        </div>

        {/* AR Visualization Modal */}
        <ARVisualizationModal
          isOpen={arModal?.isOpen}
          onClose={() => setArModal({ isOpen: false, product: null })}
          product={arModal?.product}
        />

        {/* Floating AR Button */}
        <button
          onClick={() => handleARVisualization(filteredProducts?.[0])}
          className="fixed bottom-6 right-6 w-14 h-14 bg-conversion-accent hover:bg-conversion-accent/90 text-white rounded-full shadow-brand-lg flex items-center justify-center transition-all duration-200 hover:scale-105 z-40"
          title="Try AR Visualization"
        >
          <Icon name="Smartphone" size={24} />
        </button>
      </div>
    </>
  );
};

export default ProductCatalog;