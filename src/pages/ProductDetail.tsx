import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, ShoppingCartIcon, PencilIcon } from 'lucide-react';
import { products } from '../utils/mockData';
import Button from '../components/ui/Button';
import { useCart } from '../contexts/CartContext';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
const ProductDetail: React.FC = () => {
  const { id } = useParams<{
    id: string;
  }>();
  const [product, setProduct] = useState(products.find((p) => p.id === id));
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('#1E40AF'); // Default blue
  const { addToCart } = useCart();
  useEffect(() => {
    // Find product by id
    const foundProduct = products.find((p) => p.id === id);
    setProduct(foundProduct);
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, [id]);
  const handleAddToCart = () => {
    if (product) {
      addToCart(
        product,
        quantity,
        product.customizable ?
        {
          color: selectedColor
        } :
        undefined
      );
    }
  };
  if (!product) {
    return (
      <div className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-white p-8 rounded-lg shadow-sm text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Product Not Found
            </h2>
            <p className="text-gray-600 mb-6">
              The product you're looking for doesn't exist or has been removed.
            </p>
            <Link to="/products">
              <Button variant="primary">Back to Products</Button>
            </Link>
          </div>
        </div>
      </div>);

  }
  // Simple Box component for 3D preview
  const Box = () => {
    return (
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color={selectedColor} />
      </mesh>);

  };
  return (
    <main className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="mb-6">
          <Link
            to="/products"
            className="inline-flex items-center text-gray-600 hover:text-blue-600">
            
            <ArrowLeftIcon className="w-4 h-4 mr-1" /> Back to Products
          </Link>
        </div>
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-6 md:p-8">
              {product.model ?
              <div className="w-full h-96 bg-gray-100 rounded-lg">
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
                </div> :

              <motion.div
                className="w-full h-96 bg-gray-100 rounded-lg overflow-hidden"
                whileHover={{
                  scale: 1.02
                }}
                transition={{
                  duration: 0.3
                }}>
                
                  <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain" />
                
                </motion.div>
              }
            </div>
            <div className="p-6 md:p-8 flex flex-col">
              <div className="mb-4">
                {product.customizable &&
                <span className="inline-block bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full mb-2">
                    Customizable
                  </span>
                }
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {product.name}
                </h1>
                <p className="text-2xl font-bold text-blue-600 mb-4">
                  ₹{product.price}
                </p>
                <div className="prose text-gray-600 mb-6">
                  <p>{product.description}</p>
                  <ul className="mt-4">
                    <li>High-quality 3D printed material</li>
                    <li>Precision engineering for durability</li>
                    <li>Weight: {product.weight || 100}g</li>
                  </ul>
                </div>
              </div>
              {product.customizable &&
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
                    className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-gray-800' : 'border-transparent'}`}
                    style={{
                      backgroundColor: color
                    }} />

                  )}
                  </div>
                </div>
              }
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">Quantity</h3>
                <div className="flex items-center">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-l border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">
                    
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) =>
                    setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                    }
                    className="w-16 h-10 border-t border-b border-gray-300 text-center text-gray-700 [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none" />
                  
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 rounded-r border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">
                    
                    +
                  </button>
                </div>
              </div>
              <div className="mt-auto flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleAddToCart}
                  className="flex items-center justify-center">
                  
                  <ShoppingCartIcon className="w-5 h-5 mr-2" /> Add to Cart
                </Button>
                {product.customizable &&
                <Link
                  to={`/customize/${product.id}`}
                  className="w-full sm:w-auto">
                  
                    <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    className="flex items-center justify-center">
                    
                      <PencilIcon className="w-5 h-5 mr-2" /> Customize
                    </Button>
                  </Link>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>);

};
export default ProductDetail;