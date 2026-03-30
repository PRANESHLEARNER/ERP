
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const SalesPage = () => {
  const sales = [
    { id: 1, customer: 'Kavita Singh', product: 'Santoor Soap', quantity: 5, total: '₹200', date: '2023-10-01', status: 'Completed' },
    { id: 2, customer: 'Amit Patel', product: 'Parle-G Biscuits', quantity: 20, total: '₹200', date: '2023-10-01', status: 'Completed' },
    { id: 3, customer: 'Sunita Rao', product: 'Tata Tea', quantity: 2, total: '₹400', date: '2023-10-02', status: 'Processing' },
    { id: 4, customer: 'Rajesh Kumar', product: 'Amul Butter', quantity: 3, total: '₹150', date: '2023-10-02', status: 'Shipped' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'text-green-600 bg-green-100';
      case 'Processing': return 'text-blue-600 bg-blue-100';
      case 'Shipped': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Sales</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          New Sale
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Order ID</th>
              <th className="py-3 px-4 text-left">Customer</th>
              <th className="py-3 px-4 text-left">Product</th>
              <th className="py-3 px-4 text-left">Quantity</th>
              <th className="py-3 px-4 text-left">Total</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, index) => (
              <motion.tr
                key={sale.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{sale.id}</td>
                <td className="py-3 px-4">{sale.customer}</td>
                <td className="py-3 px-4">{sale.product}</td>
                <td className="py-3 px-4">{sale.quantity}</td>
                <td className="py-3 px-4">{sale.total}</td>
                <td className="py-3 px-4">{sale.date}</td>
                <td className="py-3 px-4">
                  <span className={`py-1 px-3 rounded-full text-sm ${getStatusColor(sale.status)}`}>
                    {sale.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default SalesPage;
