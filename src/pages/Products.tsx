import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, SlidersHorizontal, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import ProductCard from '../components/ProductCard';
import { products, materials, colors } from '../data/products';
import type { Product } from '../data/products';

interface ProductsProps {
  onInquiry: (product: Product) => void;
  onWishlist: (product: Product) => void;
  wishlistIds: string[];
}

export default function Products({ onInquiry, onWishlist, wishlistIds }: ProductsProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [selectedColor, setSelectedColor] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))];

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) setSelectedCategory(category);
  }, [searchParams]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory);
    }
    if (selectedMaterial !== 'All') {
      result = result.filter((p) => p.material === selectedMaterial);
    }
    if (selectedColor !== 'All') {
      result = result.filter((p) => p.colors.includes(selectedColor));
    }
    if (priceRange !== 'All') {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter((p) => {
        if (max) return p.price >= min && p.price <= max;
        return p.price >= min;
      });
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (a.isNew ? -1 : 1));
        break;
      case 'bestsellers':
        result.sort((a, b) => (a.isBestSeller ? -1 : 1));
        break;
    }

    return result;
  }, [selectedCategory, selectedMaterial, selectedColor, priceRange, sortBy, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSelectedMaterial('All');
    setSelectedColor('All');
    setPriceRange('All');
    setSearchQuery('');
    setSearchParams({});
  };

  return (
    <section className="pt-32 pb-24 bg-charcoal min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Our Collection" subtitle="Premium Furniture" />

        {/* Search & Filter Bar */}
        <div className="mb-10">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream placeholder:text-warm-gray"
              />
            </div>
            <div className="flex gap-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">New Arrivals</option>
                <option value="bestsellers">Best Sellers</option>
              </select>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden px-4 py-3 bg-charcoal-light border border-white/10 rounded-xl text-cream flex items-center gap-2"
              >
                <SlidersHorizontal className="w-5 h-5" />
                Filters
              </button>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  if (cat === 'All') {
                    setSearchParams({});
                  } else {
                    setSearchParams({ category: cat });
                  }
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-orange text-white'
                    : 'bg-charcoal-light text-cream hover:bg-white/10 border border-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 1024) && (
              <motion.aside
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className={`${showFilters ? 'fixed inset-y-0 left-0 z-50 w-80 bg-charcoal p-6 overflow-y-auto lg:relative lg:w-64 lg:p-0 lg:bg-transparent' : 'hidden lg:block w-64 shrink-0'}`}
              >
                {showFilters && (
                  <button
                    onClick={() => setShowFilters(false)}
                    className="lg:hidden absolute top-4 right-4 p-2 text-cream"
                  >
                    <X className="w-6 h-6" />
                  </button>
                )}

                <div className="space-y-8">
                  <div>
                    <h4 className="text-cream font-semibold mb-4 flex items-center gap-2">
                      <Filter className="w-4 h-4 text-orange" />
                      Filters
                    </h4>
                    <button
                      onClick={clearFilters}
                      className="text-sm text-orange hover:text-orange-light transition-colors"
                    >
                      Clear all filters
                    </button>
                  </div>

                  <div>
                    <h5 className="text-cream font-medium mb-3">Category</h5>
                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="category"
                            checked={selectedCategory === cat}
                            onChange={() => {
                              setSelectedCategory(cat);
                              if (cat === 'All') {
                                setSearchParams({});
                              } else {
                                setSearchParams({ category: cat });
                              }
                            }}
                            className="w-4 h-4 accent-orange"
                          />
                          <span className="text-warm-gray group-hover:text-cream transition-colors text-sm">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-cream font-medium mb-3">Price Range</h5>
                    <div className="space-y-2">
                      {['All', '0-500', '500-1000', '1000-1500', '1500+'].map((range) => (
                        <label key={range} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="price"
                            checked={priceRange === range}
                            onChange={() => setPriceRange(range)}
                            className="w-4 h-4 accent-orange"
                          />
                          <span className="text-warm-gray group-hover:text-cream transition-colors text-sm">
                            {range === 'All' ? 'All Prices' : range === '1500+' ? 'Over €1,500' : `€${range.replace('-', ' - €')}`}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-cream font-medium mb-3">Material</h5>
                    <div className="space-y-2">
                      {['All', ...materials].map((mat) => (
                        <label key={mat} className="flex items-center gap-3 cursor-pointer group">
                          <input
                            type="radio"
                            name="material"
                            checked={selectedMaterial === mat}
                            onChange={() => setSelectedMaterial(mat)}
                            className="w-4 h-4 accent-orange"
                          />
                          <span className="text-warm-gray group-hover:text-cream transition-colors text-sm">{mat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-cream font-medium mb-3">Color</h5>
                    <div className="flex flex-wrap gap-2">
                      {['All', ...colors].map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                            selectedColor === color
                              ? 'bg-orange text-white'
                              : 'bg-charcoal-light text-warm-gray hover:text-cream border border-white/10'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {showFilters && (
            <div className="fixed inset-0 z-40 bg-charcoal-dark/80 lg:hidden" onClick={() => setShowFilters(false)} />
          )}

          {/* Product Grid */}
          <div className="flex-1">
            <p className="text-warm-gray mb-6">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-20 h-20 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Search className="w-10 h-10 text-warm-gray" />
                </div>
                <h3 className="text-cream text-xl font-semibold mb-2">No products found</h3>
                <p className="text-warm-gray mb-6">Try adjusting your filters or search query.</p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 bg-orange hover:bg-orange-dark text-white font-semibold rounded-full transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    index={index}
                    onInquiry={onInquiry}
                    onWishlist={onWishlist}
                    isWishlisted={wishlistIds.includes(product.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
