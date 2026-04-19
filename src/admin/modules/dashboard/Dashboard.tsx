import React from 'react';
import { motion } from 'framer-motion';
import {
  PackageIcon,
  ShoppingCartIcon,
  DollarSignIcon,
  UsersIcon,
  TrendingUpIcon,
  TrendingDownIcon } from
'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line } from
'recharts';
import { adminProducts, orders, users } from '../../utils/adminMockData';
const Dashboard: React.FC = () => {
  const totalProducts = adminProducts.length;
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const activeUsers = users.filter((u) => u.status === 'active').length;
  const salesData = [
  {
    month: 'Jan',
    sales: 45000
  },
  {
    month: 'Feb',
    sales: 52000
  },
  {
    month: 'Mar',
    sales: 48000
  },
  {
    month: 'Apr',
    sales: 61000
  },
  {
    month: 'May',
    sales: 55000
  },
  {
    month: 'Jun',
    sales: 67000
  }];

  const categoryData = [
  {
    name: 'Keychains',
    value: 35
  },
  {
    name: 'Lithoframes',
    value: 28
  },
  {
    name: 'Lightboxes',
    value: 22
  },
  {
    name: 'Lamps',
    value: 15
  }];

  const recentOrders = orders.slice(0, 5);
  const stats = [
  {
    title: 'Total Products',
    value: totalProducts,
    icon: PackageIcon,
    change: '+12%',
    positive: true,
    color: 'blue'
  },
  {
    title: 'Total Orders',
    value: totalOrders,
    icon: ShoppingCartIcon,
    change: '+8%',
    positive: true,
    color: 'green'
  },
  {
    title: 'Total Revenue',
    value: `₹${totalRevenue.toLocaleString()}`,
    icon: DollarSignIcon,
    change: '+23%',
    positive: true,
    color: 'orange'
  },
  {
    title: 'Active Users',
    value: activeUsers,
    icon: UsersIcon,
    change: '-2%',
    positive: false,
    color: 'purple'
  }];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening today.
          </p>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.3,
                delay: index * 0.1
              }}
              className="bg-white rounded-lg shadow-sm p-6">
              
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div
                  className={`flex items-center text-sm ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  
                  {stat.positive ?
                  <TrendingUpIcon className="w-4 h-4 mr-1" /> :

                  <TrendingDownIcon className="w-4 h-4 mr-1" />
                  }
                  {stat.change}
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium">
                {stat.title}
              </h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {stat.value}
              </p>
            </motion.div>);

        })}
      </div>
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.3,
            delay: 0.4
          }}
          className="bg-white rounded-lg shadow-sm p-6">
          
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Sales Overview
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#3B82F6"
                strokeWidth={2} />
              
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.3,
            delay: 0.5
          }}
          className="bg-white rounded-lg shadow-sm p-6">
          
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Products by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#F97316" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
      {/* Recent Orders */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 0.3,
          delay: 0.6
        }}
        className="bg-white rounded-lg shadow-sm">
        
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order) =>
              <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.customerName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ₹{order.total}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                    className={`px-2 py-1 text-xs font-medium rounded-full ${order.deliveryStatus === 'delivered' ? 'bg-green-100 text-green-800' : order.deliveryStatus === 'shipped' ? 'bg-blue-100 text-blue-800' : order.deliveryStatus === 'processing' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                    
                      {order.deliveryStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(order.orderDate).toLocaleDateString()}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>);

};
export default Dashboard;