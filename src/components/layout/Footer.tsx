import React from 'react';
import { Link } from 'react-router-dom';
import {
  InstagramIcon,
  FacebookIcon,
  TwitterIcon,
  MailIcon,
  PhoneIcon,
  MapPinIcon } from
'lucide-react';
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Shilp Sahayak
            </h3>
            <p className="text-gray-600 mb-4">
              Transforming ideas into reality through innovative 3D printing
              solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-500 hover:text-blue-600">
                <TwitterIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Products
                </Link>
              </li>
              <li>
                <Link
                  to="/customize"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Customize
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-blue-600">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/products?category=Keychains"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Keychains
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Lithoframes"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Lithoframes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Lightboxes"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Lightboxes
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Lamps"
                  className="text-gray-600 hover:text-blue-600">
                  
                  Lamps
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MailIcon className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                <span className="text-gray-600">info@shilpsahayak.com</span>
              </li>
              <li className="flex items-start">
                <PhoneIcon className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                <span className="text-gray-600">+91 98765 43210</span>
              </li>
              <li className="flex items-start">
                <MapPinIcon className="w-5 h-5 text-blue-600 mr-2 mt-0.5" />
                <span className="text-gray-600">
                  123 Innovation Street, Tech Park, Bangalore - 560001
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-8 pt-6">
          <p className="text-sm text-center text-gray-500">
            &copy; {new Date().getFullYear()} Shilp Sahayak. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>);

};
export default Footer;