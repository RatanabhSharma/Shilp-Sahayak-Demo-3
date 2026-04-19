import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBagIcon, TrashIcon, ArrowRightIcon } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import Button from '../components/ui/Button';
const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } =
  useCart();
  if (cart.length === 0) {
    return (
      <main className="pt-24 pb-16 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="flex justify-center mb-4">
              <ShoppingBagIcon className="w-16 h-16 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Your cart is empty
            </h2>
            <p className="text-gray-600 mb-6">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Link to="/products">
              <Button variant="primary" size="lg">
                Start Shopping
              </Button>
            </Link>
          </div>
        </div>
      </main>);

  }
  return (
    <main className="pt-24 pb-16 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Cart Items ({cart.length})
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-sm text-red-500 hover:text-red-700">
                    
                    Clear All
                  </button>
                </div>
                <div className="divide-y divide-gray-200">
                  {cart.map((item, index) =>
                  <motion.div
                    key={`${item.product.id}-${index}`}
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.1
                    }}
                    className="py-6">
                    
                      <div className="flex items-center">
                        <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                          <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover" />
                        
                        </div>
                        <div className="ml-4 flex-grow">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-medium text-gray-900">
                                {item.product.name}
                              </h3>
                              <p className="text-sm text-gray-500">
                                {item.product.category}
                              </p>
                              {item.customOptions &&
                            <div className="mt-1 text-sm">
                                  {item.customOptions.color &&
                              <div className="flex items-center">
                                      <span className="text-gray-600 mr-2">
                                        Color:
                                      </span>
                                      <div
                                  className="w-3 h-3 rounded-full mr-1"
                                  style={{
                                    backgroundColor:
                                    item.customOptions.color
                                  }} />
                                
                                    </div>
                              }
                                  {item.customOptions.size &&
                              <div className="flex items-center">
                                      <span className="text-gray-600 mr-2">
                                        Size:
                                      </span>
                                      <span>{item.customOptions.size}cm</span>
                                    </div>
                              }
                                </div>
                            }
                            </div>
                            <span className="font-semibold text-gray-900">
                              ₹{item.product.price}
                            </span>
                          </div>
                          <div className="flex justify-between items-center mt-4">
                            <div className="flex items-center">
                              <button
                              onClick={() =>
                              updateQuantity(
                                item.product.id,
                                Math.max(1, item.quantity - 1)
                              )
                              }
                              className="w-8 h-8 rounded-l border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">
                              
                                -
                              </button>
                              <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                              updateQuantity(
                                item.product.id,
                                Math.max(1, parseInt(e.target.value) || 1)
                              )
                              }
                              className="w-12 h-8 border-t border-b border-gray-300 text-center text-gray-700 [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-inner-spin-button]:appearance-none" />
                            
                              <button
                              onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1
                              )
                              }
                              className="w-8 h-8 rounded-r border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50">
                              
                                +
                              </button>
                            </div>
                            <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-red-500 hover:text-red-700">
                            
                              <TrashIcon className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">
                Order Summary
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium text-gray-900">
                    ₹{getCartTotal()}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-gray-900">₹100</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium text-gray-900">
                    ₹{Math.round(getCartTotal() * 0.18)}
                  </span>
                </div>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold text-gray-900">
                      Total
                    </span>
                    <span className="text-lg font-bold text-blue-600">
                      ₹
                      {getCartTotal() + 100 + Math.round(getCartTotal() * 0.18)}
                    </span>
                  </div>
                </div>
              </div>
              <Button variant="primary" size="lg" fullWidth className="mb-4">
                Proceed to Checkout
              </Button>
              <Link
                to="/products"
                className="inline-block w-full text-center text-blue-600 hover:text-blue-800 font-medium">
                
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>);

};
export default Cart;