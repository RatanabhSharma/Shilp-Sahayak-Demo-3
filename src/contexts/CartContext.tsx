import React, { useEffect, useState, createContext, useContext } from 'react';
import { Product } from '../utils/mockData';
export interface CartItem {
  product: Product;
  quantity: number;
  customOptions?: {
    color?: string;
    size?: number;
    uploadedFile?: string;
  };
}
interface CartContextType {
  cart: CartItem[];
  addToCart: (
  product: Product,
  quantity?: number,
  customOptions?: CartItem['customOptions'])
  => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}
const CartContext = createContext<CartContextType | undefined>(undefined);
export const CartProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error parsing cart from localStorage:', error);
        setCart([]);
      }
    }
  }, []);
  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  const addToCart = (
  product: Product,
  quantity = 1,
  customOptions?: CartItem['customOptions']) =>
  {
    setCart((prevCart) => {
      // Check if item already exists in cart
      const existingItemIndex = prevCart.findIndex(
        (item) =>
        item.product.id === product.id &&
        JSON.stringify(item.customOptions) === JSON.stringify(customOptions)
      );
      if (existingItemIndex !== -1) {
        // Update quantity of existing item
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        return updatedCart;
      } else {
        // Add new item to cart
        return [
        ...prevCart,
        {
          product,
          quantity,
          customOptions
        }];

      }
    });
  };
  const removeFromCart = (productId: string) => {
    setCart((prevCart) =>
    prevCart.filter((item) => item.product.id !== productId)
    );
  };
  const updateQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
    prevCart.map((item) =>
    item.product.id === productId ?
    {
      ...item,
      quantity
    } :
    item
    )
    );
  };
  const clearCart = () => {
    setCart([]);
  };
  const getCartTotal = () => {
    return cart.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getCartTotal,
        getCartCount
      }}>
      
      {children}
    </CartContext.Provider>);

};
export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};