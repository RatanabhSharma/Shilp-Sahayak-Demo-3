import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCartIcon, PencilIcon } from 'lucide-react';
import { Product } from '../../utils/mockData';
import { useCart } from '../../contexts/CartContext';
interface ProductCardProps {
  product: Product;
}
const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };
  return (
    <motion.div
      whileHover={{
        y: -5
      }}
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      
      <Link to={`/product/${product.id}`}>
        <div className="relative h-48 overflow-hidden">
          <motion.img
            whileHover={{
              scale: 1.05
            }}
            transition={{
              duration: 0.3
            }}
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover" />
          
          {product.customizable &&
          <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs py-1 px-2 rounded-full">
              Customizable
            </div>
          }
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {product.name}
          </h3>
          <p className="text-gray-500 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              ₹{product.price}
            </span>
            <div className="flex space-x-2">
              {product.customizable &&
              <Link
                to={`/customize/${product.id}`}
                onClick={(e) => e.stopPropagation()}
                className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors">
                
                  <PencilIcon className="w-4 h-4" />
                </Link>
              }
              <button
                onClick={handleAddToCart}
                className="p-2 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition-colors">
                
                <ShoppingCartIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>);

};
export default ProductCard;