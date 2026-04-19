import React, { useEffect, useState, Fragment } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  UploadIcon } from
'lucide-react';
import { products } from '../utils/mockData';
import Button from '../components/ui/Button';
import FileUpload from '../components/ui/FileUpload';
import { useCart } from '../contexts/CartContext';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
const steps = ['Upload', 'Adjust', 'Preview'];
const Customize: React.FC = () => {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [product, setProduct] = useState(
    id ? products.find((p) => p.id === id) : null
  );
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedColor, setSelectedColor] = useState('#1E40AF'); // Default blue
  const [size, setSize] = useState(50);
  const { addToCart } = useCart();
  useEffect(() => {
    if (id) {
      const foundProduct = products.find((p) => p.id === id);
      setProduct(foundProduct || null);
    }
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, [id]);
  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };
  const handleFileRemove = () => {
    setUploadedFile(null);
  };
  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };
  const handlePrevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  const calculateEstimatedPrice = () => {
    if (!product) return 0;
    // Mock calculation based on size
    const basePrice = product.price * (size / 50);
    // Add a random component to simulate weight calculation
    const mockWeight = size * 0.8 + Math.random() * 10;
    const pricePerGram = 12;
    return Math.round(basePrice + mockWeight * pricePerGram);
  };
  const handleAddToCart = () => {
    if (product) {
      addToCart(product, 1, {
        color: selectedColor,
        size: size,
        uploadedFile: uploadedFile ? uploadedFile.name : undefined
      });
      navigate('/cart');
    }
  };
  // Simple Box component for 3D preview
  const Box = () => {
    return (
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[size / 25, size / 25, size / 25]} />
        <meshStandardMaterial color={selectedColor} />
      </mesh>);

  };
  return (
    <main className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) =>
            <Fragment key={step}>
                <div className="flex flex-col items-center">
                  <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${currentStep >= index ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  
                    {currentStep > index ?
                  <CheckIcon className="w-5 h-5" /> :

                  <span>{index + 1}</span>
                  }
                  </div>
                  <span
                  className={`mt-2 text-sm ${currentStep >= index ? 'text-blue-600 font-medium' : 'text-gray-500'}`}>
                  
                    {step}
                  </span>
                </div>
                {index < steps.length - 1 &&
              <div
                className={`flex-grow h-0.5 mx-2 ${currentStep > index ? 'bg-blue-600' : 'bg-gray-200'}`} />

              }
              </Fragment>
            )}
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-6 md:p-8">
          <div className="max-w-4xl mx-auto">
            {/* Step 1: Upload */}
            {currentStep === 0 &&
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.5
              }}>
              
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Upload Your Design
                  </h2>
                  <p className="text-gray-600">
                    Upload an image or 3D model file to customize your product
                  </p>
                </div>
                <div className="mb-8">
                  <FileUpload
                  onFileUpload={handleFileUpload}
                  onFileRemove={handleFileRemove}
                  uploadedFile={uploadedFile} />
                
                </div>
                {product &&
              <div className="bg-blue-50 p-4 rounded-lg mb-8">
                    <h3 className="font-medium text-blue-900 mb-2">
                      Selected Product
                    </h3>
                    <div className="flex items-center">
                      <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded" />
                  
                      <div className="ml-4">
                        <p className="font-medium text-gray-900">
                          {product.name}
                        </p>
                        <p className="text-gray-600">
                          Base price: ₹{product.price}
                        </p>
                      </div>
                    </div>
                  </div>
              }
              </motion.div>
            }
            {/* Step 2: Adjust */}
            {currentStep === 1 &&
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.5
              }}>
              
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Customize Your Design
                  </h2>
                  <p className="text-gray-600">
                    Adjust the size, color, and other properties of your product
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <div className="mb-6">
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
                        className={`w-10 h-10 rounded-full border-2 ${selectedColor === color ? 'border-gray-800' : 'border-transparent'}`}
                        style={{
                          backgroundColor: color
                        }} />

                      )}
                      </div>
                    </div>
                    <div className="mb-6">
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
                  </div>
                  <div className="bg-gray-100 rounded-lg p-4 h-80">
                    {uploadedFile && uploadedFile.type.startsWith('image/') ?
                  <div className="w-full h-full flex items-center justify-center">
                        <img
                      src={URL.createObjectURL(uploadedFile)}
                      alt="Preview"
                      className="max-w-full max-h-full object-contain" />
                    
                      </div> :

                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                        <p>File preview not available</p>
                      </div>
                  }
                  </div>
                </div>
              </motion.div>
            }
            {/* Step 3: Preview */}
            {currentStep === 2 &&
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.5
              }}>
              
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Preview Your Design
                  </h2>
                  <p className="text-gray-600">
                    Review your customized product before adding to cart
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-100 rounded-lg overflow-hidden h-80">
                    <Canvas
                    camera={{
                      position: [0, 0, 5]
                    }}>
                    
                      <ambientLight intensity={0.5} />
                      <spotLight
                      position={[10, 10, 10]}
                      angle={0.15}
                      penumbra={1} />
                    
                      <Box />
                      <OrbitControls />
                    </Canvas>
                  </div>
                  <div>
                    <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
                      <h3 className="font-medium text-gray-900 mb-4">
                        Product Summary
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Product:</span>
                          <span className="font-medium text-gray-900">
                            {product?.name || 'Custom Product'}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Color:</span>
                          <div className="flex items-center">
                            <div
                            className="w-4 h-4 rounded-full mr-2"
                            style={{
                              backgroundColor: selectedColor
                            }} />
                          
                            <span className="font-medium text-gray-900">
                              {selectedColor === '#1E40AF' ?
                            'Blue' :
                            selectedColor === '#B91C1C' ?
                            'Red' :
                            selectedColor === '#047857' ?
                            'Green' :
                            selectedColor === '#7C3AED' ?
                            'Purple' :
                            'Black'}
                            </span>
                          </div>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Size:</span>
                          <span className="font-medium text-gray-900">
                            {size} cm
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">File:</span>
                          <span className="font-medium text-gray-900">
                            {uploadedFile ?
                          uploadedFile.name :
                          'No file uploaded'}
                          </span>
                        </div>
                        <div className="border-t border-gray-200 pt-3 mt-3">
                          <div className="flex justify-between">
                            <span className="text-gray-800 font-medium">
                              Total Price:
                            </span>
                            <span className="font-bold text-blue-600 text-xl">
                              ₹{calculateEstimatedPrice()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleAddToCart}
                    className="flex items-center justify-center"
                    disabled={!product}>
                    
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </motion.div>
            }
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={
                currentStep === 0 ?
                () => navigate('/products') :
                handlePrevStep
                }
                className="flex items-center">
                
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                {currentStep === 0 ? 'Back to Products' : 'Previous Step'}
              </Button>
              {currentStep < steps.length - 1 &&
              <Button
                variant="primary"
                onClick={handleNextStep}
                className="flex items-center"
                disabled={currentStep === 0 && !uploadedFile}>
                
                  Next Step <ArrowRightIcon className="w-4 h-4 ml-2" />
                </Button>
              }
            </div>
          </div>
        </div>
      </div>
    </main>);

};
export default Customize;