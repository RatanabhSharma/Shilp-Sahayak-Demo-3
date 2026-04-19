import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';
interface AdminLayoutProps {
  children: React.ReactNode;
}
const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isCollapsed={isCollapsed} toggleSidebar={toggleSidebar} />
      <TopNav isCollapsed={isCollapsed} />
      <main
        className={`pt-20 transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'}`}>
        
        <div className="p-6">{children}</div>
      </main>
    </div>);

};
export default AdminLayout;