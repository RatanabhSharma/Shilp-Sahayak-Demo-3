import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersIcon, XIcon } from 'lucide-react';
import { products, categories } from '../utils/mockData';
import ProductCard from '../components/products/ProductCard';
const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'All'
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3000]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  useEffect(() => {
    // Update URL when filters change
    const params = new URLSearchParams();
    if (selectedCategory !== 'All') {
      params.set('category', selectedCategory);
    }
    setSearchParams(params);
    // Filter products
    let filtered = products;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }
    filtered = filtered.filter(
      (product) =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );
    setFilteredProducts(filtered);
  }, [selectedCategory, priceRange, setSearchParams]);
  // Set initial category from URL
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
  };
  const handlePriceChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  index: number) =>
  {
    const newValue = parseInt(e.target.value);
    setPriceRange((prev) => {
      const newRange = [...prev] as [number, number];
      newRange[index] = newValue;
      return newRange;
    });
  };
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  return (
    <main className="pt-20 pb-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Products</h1>
          <p className="text-gray-600">
            Explore our collection of premium 3D printed products
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <button
              onClick={toggleFilter}
              className="flex items-center justify-center w-full py-2 px-4 bg-white border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
              
              <SlidersIcon className="w-4 h-4 mr-2" />
              {isFilterOpen ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>
          {/* Filter Sidebar */}
          <motion.aside
            className={`lg:block lg:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden'}`}
            initial={{
              x: -20,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            transition={{
              duration: 0.3
            }}>
            
            <div className="bg-white p-6 rounded-lg shadow-sm sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange([0, 3000]);
                  }}
                  className="text-sm text-blue-600 hover:text-blue-800">
                  
                  Reset All
                </button>
              </div>
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) =>
                  <div key={category} className="flex items-center">
                      <button
                      onClick={() => handleCategoryChange(category)}
                      className={`flex items-center w-full py-1.5 px-2 rounded-md text-left ${selectedCategory === category ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      
                        {category}
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Min Price: ₹{priceRange[0]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="3000"
                      step="100"
                      value={priceRange[0]}
                      onChange={(e) => handlePriceChange(e, 0)}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Max Price: ₹{priceRange[1]}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="3000"
                      step="100"
                      value={priceRange[1]}
                      onChange={(e) => handlePriceChange(e, 1)}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
          {/* Product Grid */}
          <div className="flex-grow">
            <div className="bg-white p-4 rounded-lg shadow-sm mb-6">
              <div className="flex justify-between items-center">
                <p className="text-gray-600">
                  Showing{' '}
                  <span className="font-medium">{filteredProducts.length}</span>{' '}
                  products
                </p>
                <div className="flex items-center">
                  {selectedCategory !== 'All' &&
                  <div className="flex items-center bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {selectedCategory}
                      <button
                      onClick={() => setSelectedCategory('All')}
                      className="ml-1 text-blue-700 hover:text-blue-900">
                      
                        <XIcon className="w-4 h-4" />
                      </button>
                    </div>
                  }
                </div>
              </div>
            </div>
            {filteredProducts.length === 0 ?
            <div className="bg-white p-8 rounded-lg shadow-sm text-center">
                <p className="text-lg text-gray-600">
                  No products found matching your criteria.
                </p>
                <button
                onClick={() => {
                  setSelectedCategory('All');
                  setPriceRange([0, 3000]);
                }}
                className="mt-4 text-blue-600 hover:text-blue-800 font-medium">
                
                  Reset Filters
                </button>
              </div> :

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) =>
              <ProductCard key={product.id} product={product} />
              )}
              </div>
            }
          </div>
        </div>
      </div>
    </main>);

};
export default Products;