import React, { useEffect, useState, createContext, useContext } from 'react';
interface AdminUser {
  email: string;
  name: string;
  role: 'admin';
}
interface AdminAuthContextType {
  adminUser: AdminUser | null;
  isAdminAuthenticated: boolean;
  adminLogin: (email: string, password: string) => Promise<boolean>;
  adminLogout: () => void;
}
const AdminAuthContext = createContext<AdminAuthContextType | undefined>(
  undefined
);
export const AdminAuthProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  useEffect(() => {
    const storedAdmin = localStorage.getItem('adminUser');
    if (storedAdmin) {
      try {
        setAdminUser(JSON.parse(storedAdmin));
      } catch (error) {
        console.error('Error parsing admin user from localStorage:', error);
      }
    }
  }, []);
  const adminLogin = async (
  email: string,
  password: string)
  : Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Mock admin authentication
        if (email === 'admin@shilpsahayak.com' && password === 'admin123') {
          const newAdmin = {
            email,
            name: 'Admin User',
            role: 'admin' as const
          };
          setAdminUser(newAdmin);
          localStorage.setItem('adminUser', JSON.stringify(newAdmin));
          resolve(true);
        } else {
          resolve(false);
        }
      }, 800);
    });
  };
  const adminLogout = () => {
    setAdminUser(null);
    localStorage.removeItem('adminUser');
  };
  return (
    <AdminAuthContext.Provider
      value={{
        adminUser,
        isAdminAuthenticated: !!adminUser,
        adminLogin,
        adminLogout
      }}>
      
      {children}
    </AdminAuthContext.Provider>);

};
export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};