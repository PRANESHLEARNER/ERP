
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  const stats = [
    { title: 'Total Sales', value: '₹1,50,000', change: '+5%', changeType: 'increase' },
    { title: 'New Customers', value: '12', change: '+10%', changeType: 'increase' },
    { title: 'Pending Invoices', value: '3', change: '-2%', changeType: 'decrease' },
    { title: 'Completed Tasks', value: '25', change: '+15%', changeType: 'increase' },
  ];

  const getChangeColor = (changeType: string) => {
    return changeType === 'increase' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-lg font-semibold text-gray-600 mb-2">{stat.title}</h2>
            <p className="text-3xl font-bold">{stat.value}</p>
            <p className={`text-sm ${getChangeColor(stat.changeType)}`}>{stat.change} from last month</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Sales Overview</h2>
          {/* Placeholder for a chart */}
          <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <p className="text-gray-500">Sales chart will be here</p>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white rounded-lg shadow-md p-6"
        >
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <ul className="space-y-4">
            <li className="flex items-center">- New sale of ₹15,000 from Priya Sharma.</li>
            <li className="flex items-center">- New customer: Rahul Kumar.</li>
            <li className="flex items-center">- Task &apos;Follow up with leads&apos; completed.</li>
            <li className="flex items-center">- Invoice INV-003 was paid.</li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;
