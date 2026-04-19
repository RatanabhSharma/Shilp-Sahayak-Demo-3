import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboardIcon,
  PackageIcon,
  ShoppingCartIcon,
  FolderIcon,
  UsersIcon,
  BarChartIcon,
  SettingsIcon,
  ChevronLeftIcon,
  ChevronRightIcon } from
'lucide-react';
interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}
const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  const location = useLocation();
  const navItems = [
  {
    path: '/admindashboard',
    label: 'Dashboard',
    icon: LayoutDashboardIcon
  },
  {
    path: '/admindashboard/products',
    label: 'Products',
    icon: PackageIcon
  },
  {
    path: '/admindashboard/orders',
    label: 'Orders',
    icon: ShoppingCartIcon
  },
  {
    path: '/admindashboard/categories',
    label: 'Categories',
    icon: FolderIcon
  },
  {
    path: '/admindashboard/users',
    label: 'Users',
    icon: UsersIcon
  },
  {
    path: '/admindashboard/analytics',
    label: 'Analytics',
    icon: BarChartIcon
  },
  {
    path: '/admindashboard/settings',
    label: 'Settings',
    icon: SettingsIcon
  }];

  return (
    <aside
      className={`fixed left-0 top-0 h-screen bg-white border-r border-gray-200 transition-all duration-300 z-40 ${isCollapsed ? 'w-20' : 'w-64'}`}>
      
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed &&
        <div className="flex items-center">
            <div className="text-xl font-bold text-blue-600">SS</div>
            <span className="ml-2 text-sm font-medium">Admin</span>
          </div>
        }
        <button
          onClick={toggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
          
          {isCollapsed ?
          <ChevronRightIcon className="w-5 h-5 text-gray-600" /> :

          <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
          }
        </button>
      </div>
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center p-3 rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-600' : 'text-gray-700 hover:bg-gray-50'}`}>
                  
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed &&
                  <span className="ml-3 font-medium">{item.label}</span>
                  }
                </Link>
              </li>);

          })}
        </ul>
      </nav>
    </aside>);

};
export default Sidebar;