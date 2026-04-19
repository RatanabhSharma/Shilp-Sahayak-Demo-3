import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area } from
'recharts';
import {
  TrendingUpIcon,
  TrendingDownIcon,
  DollarSignIcon,
  ShoppingCartIcon } from
'lucide-react';
const Analytics: React.FC = () => {
  const revenueData = [
  {
    month: 'Jan',
    revenue: 45000,
    orders: 120
  },
  {
    month: 'Feb',
    revenue: 52000,
    orders: 145
  },
  {
    month: 'Mar',
    revenue: 48000,
    orders: 132
  },
  {
    month: 'Apr',
    revenue: 61000,
    orders: 168
  },
  {
    month: 'May',
    revenue: 55000,
    orders: 151
  },
  {
    month: 'Jun',
    revenue: 67000,
    orders: 189
  }];

  const categoryPerformance = [
  {
    category: 'Keychains',
    sales: 245,
    revenue: 73255
  },
  {
    category: 'Lithoframes',
    sales: 189,
    revenue: 151011
  },
  {
    category: 'Lightboxes',
    sales: 134,
    revenue: 200866
  },
  {
    category: 'Lamps',
    sales: 165,
    revenue: 214335
  }];

  const customerData = [
  {
    name: 'New Customers',
    value: 45
  },
  {
    name: 'Returning Customers',
    value: 55
  }];

  const COLORS = ['#3B82F6', '#F97316', '#10B981', '#8B5CF6'];
  const metrics = [
  {
    title: 'Average Order Value',
    value: '₹1,247',
    change: '+15.3%',
    positive: true,
    icon: DollarSignIcon
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '+0.8%',
    positive: true,
    icon: TrendingUpIcon
  },
  {
    title: 'Cart Abandonment',
    value: '68.5%',
    change: '-5.2%',
    positive: true,
    icon: ShoppingCartIcon
  },
  {
    title: 'Customer Retention',
    value: '82.3%',
    change: '+2.1%',
    positive: true,
    icon: TrendingUpIcon
  }];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-1">
          Track your business performance and insights
        </p>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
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
                <div className="p-3 rounded-lg bg-blue-100">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div
                  className={`flex items-center text-sm ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                  
                  {metric.positive ?
                  <TrendingUpIcon className="w-4 h-4 mr-1" /> :

                  <TrendingDownIcon className="w-4 h-4 mr-1" />
                  }
                  {metric.change}
                </div>
              </div>
              <h3 className="text-gray-600 text-sm font-medium">
                {metric.title}
              </h3>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {metric.value}
              </p>
            </motion.div>);

        })}
      </div>
      {/* Revenue & Orders Chart */}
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
          Revenue & Orders Trend
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              stroke="#3B82F6"
              fill="#3B82F6"
              fillOpacity={0.3}
              name="Revenue (₹)" />
            
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="orders"
              stroke="#F97316"
              fill="#F97316"
              fillOpacity={0.3}
              name="Orders" />
            
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
      {/* Category Performance & Customer Distribution */}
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
            delay: 0.5
          }}
          className="bg-white rounded-lg shadow-sm p-6">
          
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Category Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" fill="#3B82F6" name="Sales" />
              <Bar dataKey="revenue" fill="#F97316" name="Revenue (₹)" />
            </BarChart>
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
            delay: 0.6
          }}
          className="bg-white rounded-lg shadow-sm p-6">
          
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Customer Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={customerData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value">
                
                {customerData.map((entry, index) =>
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]} />

                )}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>);

};
export default Analytics;