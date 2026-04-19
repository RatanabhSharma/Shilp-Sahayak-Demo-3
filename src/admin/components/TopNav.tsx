import React, { useState } from 'react';
import { SearchIcon, BellIcon, UserIcon, LogOutIcon } from 'lucide-react';
import { useAdminAuth } from '../contexts/AdminAuthContext';
import { useNavigate } from 'react-router-dom';
interface TopNavProps {
  isCollapsed: boolean;
}
const TopNav: React.FC<TopNavProps> = ({ isCollapsed }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const { adminUser, adminLogout } = useAdminAuth();
  const navigate = useNavigate();
  const handleLogout = () => {
    adminLogout();
    navigate('/admin-login');
  };
  return (
    <header
      className={`fixed top-0 right-0 bg-white border-b border-gray-200 z-30 transition-all duration-300 ${isCollapsed ? 'left-20' : 'left-64'}`}>
      
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search products, orders, users..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
            
          </div>
        </div>
        <div className="flex items-center space-x-4 ml-4">
          <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <BellIcon className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></span>
          </button>
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors">
              
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm font-medium text-gray-700 hidden sm:block">
                {adminUser?.name}
              </span>
            </button>
            {isProfileOpen &&
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                <div className="px-4 py-2 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-900">
                    {adminUser?.name}
                  </p>
                  <p className="text-xs text-gray-500">{adminUser?.email}</p>
                </div>
                <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                
                  <LogOutIcon className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    </header>);

};
export default TopNav;