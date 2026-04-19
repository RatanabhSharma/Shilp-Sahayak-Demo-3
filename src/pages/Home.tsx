import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { categories, products } from '../utils/mockData';
import Button from '../components/ui/Button';
import ProductCard from '../components/products/ProductCard';
import FileUpload from '../components/ui/FileUpload';
const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedColor, setSelectedColor] = useState('#1E40AF'); // Default blue
  const [size, setSize] = useState(50);
  const featuredRef = useRef(null);
  const customizeRef = useRef(null);
  const isFeaturedInView = useInView(featuredRef, {
    once: true,
    amount: 0.2
  });
  const isCustomizeInView = useInView(customizeRef, {
    once: true,
    amount: 0.2
  });
  const featuredProducts = products.slice(0, 6);
  const heroSlides = [
  {
    title: 'Custom 3D Printed Keychains',
    description: 'Personalize your everyday carry with our custom keychains',
    image:
    'https://images.unsplash.com/photo-1631173716529-fd1696a807b0?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    cta: 'Shop Keychains',
    link: '/products?category=Keychains'
  },
  {
    title: '3D Lithoframes',
    description: 'Transform your favorite photos into stunning 3D art pieces',
    image:
    'https://images.unsplash.com/photo-1518998053901-5348d3961a04?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    cta: 'Shop Lithoframes',
    link: '/products?category=Lithoframes'
  },
  {
    title: 'Modern Lightboxes',
    description: 'Illuminate your space with our designer lightboxes',
    image:
    'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
    cta: 'Shop Lightboxes',
    link: '/products?category=Lightboxes'
  }];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };
  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };
  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };
  const handleFileRemove = () => {
    setUploadedFile(null);
  };
  const calculateEstimatedPrice = () => {
    if (!uploadedFile) return 0;
    // Mock calculation based on size
    const basePrice = 10 * (size / 10);
    // Add a random component to simulate weight calculation
    const mockWeight = size * 0.8 + Math.random() * 10;
    const pricePerGram = 12;
    return Math.round(basePrice + mockWeight * pricePerGram);
  };
  return (
    <main className="pt-16">
      {/* Hero Carousel */}
      <section className="relative h-[500px] overflow-hidden">
        {heroSlides.map((slide, index) =>
        <motion.div
          key={index}
          className="absolute inset-0 flex items-center"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: currentSlide === index ? 1 : 0
          }}
          transition={{
            duration: 0.5
          }}
          style={{
            zIndex: currentSlide === index ? 1 : 0
          }}>
          
            <div className="absolute inset-0 bg-black bg-opacity-40 z-10" />
            <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover" />
          
            <div className="container mx-auto px-4 relative z-20 text-white">
              <div className="max-w-2xl">
                <motion.h1
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: currentSlide === index ? 0 : 20,
                  opacity: currentSlide === index ? 1 : 0
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.2
                }}
                className="text-4xl md:text-5xl font-bold mb-4">
                
                  {slide.title}
                </motion.h1>
                <motion.p
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: currentSlide === index ? 0 : 20,
                  opacity: currentSlide === index ? 1 : 0
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.4
                }}
                className="text-lg mb-6">
                
                  {slide.description}
                </motion.p>
                <motion.div
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: currentSlide === index ? 0 : 20,
                  opacity: currentSlide === index ? 1 : 0
                }}
                transition={{
                  duration: 0.5,
                  delay: 0.6
                }}>
                
                  <Link to={slide.link}>
                    <Button variant="primary" size="lg">
                      {slide.cta} <ArrowRightIcon className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
        {/* Carousel Controls */}
        <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center space-x-2">
          {heroSlides.map((_, index) =>
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${currentSlide === index ? 'bg-white' : 'bg-white/50'}`} />

          )}
        </div>
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full">
          
          <ChevronLeftIcon className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full">
          
          <ChevronRightIcon className="w-6 h-6" />
        </button>
      </section>
      {/* Featured Products */}
      <section ref={featuredRef} className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <motion.h2
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={
              isFeaturedInView ?
              {
                opacity: 1,
                y: 0
              } :
              {}
              }
              transition={{
                duration: 0.5
              }}
              className="text-3xl font-bold text-gray-900 mb-4">
              
              Featured Products
            </motion.h2>
            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={
              isFeaturedInView ?
              {
                opacity: 1,
                y: 0
              } :
              {}
              }
              transition={{
                duration: 0.5,
                delay: 0.2
              }}
              className="text-gray-600 max-w-2xl mx-auto">
              
              Discover our most popular 3D printed creations, from personalized
              keychains to elegant lightboxes
            </motion.p>
          </div>
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={
            isFeaturedInView ?
            {
              opacity: 1,
              y: 0
            } :
            {}
            }
            transition={{
              duration: 0.5,
              delay: 0.4
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {featuredProducts.map((product) =>
            <ProductCard key={product.id} product={product} />
            )}
          </motion.div>
          <div className="text-center mt-12">
            <Link to="/products">
              <Button variant="outline">
                View All Products <ArrowRightIcon className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Customize Section */}
      <section ref={customizeRef} className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{
                  opacity: 0,
                  x: -30
                }}
                animate={
                isCustomizeInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.5
                }}>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  Create Your Custom Design
                </h2>
                <p className="text-gray-600 mb-8">
                  Upload your design or photo and customize it to create a
                  unique 3D printed product. Our advanced technology brings your
                  ideas to life with precision and quality.
                </p>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">
                      Upload Your Design
                    </h3>
                    <FileUpload
                      onFileUpload={handleFileUpload}
                      onFileRemove={handleFileRemove}
                      uploadedFile={uploadedFile} />
                    
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">
                      Choose Color
                    </h3>
                    <div className="flex space-x-3">
                      {[
                      '#1E40AF',
                      '#B91C1C',
                      '#047857',
                      '#7C3AED',
                      '#000000'].
                      map((color) =>
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-gray-800' : 'border-transparent'}`}
                        style={{
                          backgroundColor: color
                        }} />

                      )}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 mb-3">
                      Size (cm)
                    </h3>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={size}
                      onChange={(e) => setSize(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                    
                    <div className="flex justify-between text-sm text-gray-500 mt-1">
                      <span>10cm</span>
                      <span>{size}cm</span>
                      <span>100cm</span>
                    </div>
                  </div>
                  {uploadedFile &&
                  <div className="bg-blue-50 p-4 rounded-lg">
                      <h3 className="font-medium text-blue-900 mb-1">
                        Price Estimate
                      </h3>
                      <div className="flex items-baseline">
                        <span className="text-2xl font-bold text-blue-900">
                          ₹{calculateEstimatedPrice()}
                        </span>
                        <span className="ml-2 text-sm text-blue-700">
                          (₹12/gram)
                        </span>
                      </div>
                    </div>
                  }
                  <Link to="/customize">
                    <Button variant="primary" fullWidth>
                      Start Customizing
                    </Button>
                  </Link>
                </div>
              </motion.div>
              <motion.div
                initial={{
                  opacity: 0,
                  x: 30
                }}
                animate={
                isCustomizeInView ?
                {
                  opacity: 1,
                  x: 0
                } :
                {}
                }
                transition={{
                  duration: 0.5,
                  delay: 0.2
                }}
                className="relative h-[400px] rounded-lg overflow-hidden">
                
                <img
                  src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="3D Printing"
                  className="w-full h-full object-cover" />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-2">
                      Bring Your Ideas to Life
                    </h3>
                    <p className="text-sm">
                      From concept to creation, we make your custom designs a
                      reality
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our range of 3D printed products across various categories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.
            filter((cat) => cat !== 'All').
            map((category) =>
            <Link
              key={category}
              to={`/products?category=${category}`}
              className="group relative h-40 rounded-lg overflow-hidden">
              
                  <img
                src={`https://source.unsplash.com/random/300x200/?${category.toLowerCase()}`}
                alt={category}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <h3 className="text-white font-medium text-lg">
                      {category}
                    </h3>
                  </div>
                </Link>
            )}
          </div>
        </div>
      </section>
    </main>);

};
export default Home;