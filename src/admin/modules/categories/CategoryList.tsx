import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusIcon, EditIcon, TrashIcon, SearchIcon } from 'lucide-react';
import { categories } from '../../utils/adminMockData';
import Button from '../../../components/ui/Button';
const CategoryList: React.FC = () => {
  const [categoryList, setCategoryList] = useState(categories);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<
    (typeof categories)[0] | null>(
    null);
  const filteredCategories = categoryList.filter((category) =>
  category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      setCategoryList(categoryList.filter((c) => c.id !== id));
    }
  };
  const handleEdit = (category: (typeof categories)[0]) => {
    setEditingCategory(category);
    setIsModalOpen(true);
  };
  const handleStatusToggle = (id: string) => {
    setCategoryList(
      categoryList.map((c) =>
      c.id === id ?
      {
        ...c,
        status: c.status === 'active' ? 'inactive' : 'active'
      } :
      c
      )
    );
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-1">Manage product categories</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <PlusIcon className="w-5 h-5 mr-2" />
          Add Category
        </Button>
      </div>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) =>
          <motion.div
            key={category.id}
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            
              <div className="relative h-40">
                <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover" />
              
                <div className="absolute top-2 right-2">
                  <button
                  onClick={() => handleStatusToggle(category.id)}
                  className={`px-2 py-1 text-xs font-medium rounded-full ${category.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                  
                    {category.status}
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {category.productCount} products
                  </span>
                  <div className="flex space-x-2">
                    <button
                    onClick={() => handleEdit(category)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded">
                    
                      <EditIcon className="w-4 h-4" />
                    </button>
                    <button
                    onClick={() => handleDelete(category.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded">
                    
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>);

};
export default CategoryList;