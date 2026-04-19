import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  PlusIcon,
  EditIcon,
  TrashIcon,
  SearchIcon,
  StarIcon } from
'lucide-react';
import { Link } from 'react-router-dom';
import { adminProducts } from '../../utils/adminMockData';
import Button from '../../../components/ui/Button';
const ProductList: React.FC = () => {
  const [products, setProducts] = useState(adminProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.
    toLowerCase().
    includes(searchTerm.toLowerCase());
    const matchesCategory =
    selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };
  const toggleFeatured = (id: string) => {
    setProducts(
      products.map((p) =>
      p.id === id ?
      {
        ...p,
        featured: !p.featured
      } :
      p
      )
    );
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600 mt-1">Manage your product inventory</p>
        </div>
        <Link to="/admindashboard/products/new">
          <Button variant="primary">
            <PlusIcon className="w-5 h-5 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            
            <option value="All">All Categories</option>
            <option value="Keychains">Keychains</option>
            <option value="Lithoframes">Lithoframes</option>
            <option value="Lightboxes">Lightboxes</option>
            <option value="Lamps">Lamps</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sales
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) =>
              <motion.tr
                key={product.id}
                initial={{
                  opacity: 0
                }}
                animate={{
                  opacity: 1
                }}
                className="hover:bg-gray-50">
                
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-10 h-10 rounded object-cover" />
                    
                      <div className="ml-4">
                        <div className="flex items-center">
                          <div className="text-sm font-medium text-gray-900">
                            {product.name}
                          </div>
                          {product.featured &&
                        <StarIcon className="w-4 h-4 ml-2 text-yellow-500 fill-current" />
                        }
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₹{product.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                    className={`text-sm ${product.stock > 50 ? 'text-green-600' : product.stock > 20 ? 'text-yellow-600' : 'text-red-600'}`}>
                    
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.sales}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                    
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                    onClick={() => toggleFeatured(product.id)}
                    className="text-yellow-600 hover:text-yellow-900"
                    title="Toggle Featured">
                    
                      <StarIcon
                      className={`w-5 h-5 ${product.featured ? 'fill-current' : ''}`} />
                    
                    </button>
                    <button className="text-blue-600 hover:text-blue-900">
                      <EditIcon className="w-5 h-5" />
                    </button>
                    <button
                    onClick={() => handleDelete(product.id)}
                    className="text-red-600 hover:text-red-900">
                    
                      <TrashIcon className="w-5 h-5" />
                    </button>
                  </td>
                </motion.tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>);

};
export default ProductList;