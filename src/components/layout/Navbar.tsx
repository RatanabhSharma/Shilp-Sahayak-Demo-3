import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCartIcon, MenuIcon, XIcon, UserIcon } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const location = useLocation();
  const { getCartCount } = useCart();
  const { user, isAuthenticated, login, logout } = useAuth();
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const success = await login(email, password);
    if (success) {
      setIsLoginModalOpen(false);
      setEmail('');
      setPassword('');
    } else {
      setLoginError('Invalid email or password (must be at least 6 characters)');
    }
  };
  const handleLogout = () => {
    logout();
  };
  const navLinks = [
  {
    path: '/',
    label: 'Home'
  },
  {
    path: '/products',
    label: 'Products'
  },
  {
    path: '/customize',
    label: 'Customize'
  },
  {
    path: '/about',
    label: 'About'
  },
  {
    path: '/contact',
    label: 'Contact'
  }];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">SS</div>
            <span className="ml-2 text-lg font-medium hidden sm:block">
              Shilp Sahayak
            </span>
          </Link>
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === link.path ? 'text-blue-600' : 'text-gray-700'}`}>
              
                {link.label}
              </Link>
            )}
          </nav>
          <div className="flex items-center space-x-4">
            <div className="relative">
              {isAuthenticated ?
              <div className="flex items-center">
                  <button
                  onClick={handleLogout}
                  className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                  
                    <UserIcon className="w-5 h-5 mr-1" />
                    <span className="hidden sm:inline">{user?.name}</span>
                  </button>
                </div> :

              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="flex items-center text-sm font-medium text-gray-700 hover:text-blue-600">
                
                  <UserIcon className="w-5 h-5" />
                  <span className="hidden sm:inline ml-1">Login</span>
                </button>
              }
            </div>
            <Link to="/cart" className="relative">
              <ShoppingCartIcon className="w-6 h-6 text-gray-700 hover:text-blue-600" />
              {getCartCount() > 0 &&
              <motion.span
                initial={{
                  scale: 0
                }}
                animate={{
                  scale: 1
                }}
                className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                
                  {getCartCount()}
                </motion.span>
              }
            </Link>
            <button
              onClick={toggleMenu}
              className="md:hidden text-gray-700 hover:text-blue-600">
              
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen &&
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        exit={{
          opacity: 0,
          y: -20
        }}
        className="md:hidden bg-white shadow-lg absolute top-full left-0 right-0">
        
          <div className="container mx-auto px-4 py-3">
            <div className="flex justify-end">
              <button
              onClick={closeMenu}
              className="text-gray-700 hover:text-blue-600">
              
                <XIcon className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col space-y-3 py-2">
              {navLinks.map((link) =>
            <Link
              key={link.path}
              to={link.path}
              onClick={closeMenu}
              className={`text-sm font-medium transition-colors hover:text-blue-600 ${location.pathname === link.path ? 'text-blue-600' : 'text-gray-700'}`}>
              
                  {link.label}
                </Link>
            )}
            </nav>
          </div>
        </motion.div>
      }
      {/* Login Modal */}
      {isLoginModalOpen &&
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="bg-white rounded-lg p-6 w-full max-w-md">
          
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Login</h2>
              <button
              onClick={() => setIsLoginModalOpen(false)}
              className="text-gray-500 hover:text-gray-700">
              
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Email
                </label>
                <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required />
              
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-medium mb-2">
                  Password
                </label>
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required />
              
              </div>
              {loginError &&
            <div className="mb-4 text-red-500 text-sm">{loginError}</div>
            }
              <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-md transition-colors">
              
                Login
              </button>
              <p className="mt-4 text-sm text-gray-600 text-center">
                This is a demo login. Any email and password (6+ chars) will
                work.
              </p>
            </form>
          </motion.div>
        </div>
      }
    </header>);

};
export default Navbar;