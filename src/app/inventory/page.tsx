
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const InventoryPage = () => {
  const inventory = [
    { id: 1, name: 'Santoor Soap', category: 'Toiletries', price: '₹40', stock: 100, status: 'In Stock' },
    { id: 2, name: 'Parle-G Biscuits', category: 'Snacks', price: '₹10', stock: 500, status: 'In Stock' },
    { id: 3, name: 'Tata Tea', category: 'Beverages', price: '₹200', stock: 200, status: 'In Stock' },
    { id: 4, name: 'Amul Butter', category: 'Dairy', price: '₹50', stock: 15, status: 'Low Stock' },
    { id: 5, name: 'Maggi Noodles', category: 'Snacks', price: '₹12', stock: 0, status: 'Out of Stock' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return 'text-green-600 bg-green-100';
      case 'Low Stock': return 'text-yellow-600 bg-yellow-100';
      case 'Out of Stock': return 'text-red-600 bg-red-100';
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
        <h1 className="text-2xl md:text-3xl font-bold">Inventory</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Add Item
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Item ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Price</th>
              <th className="py-3 px-4 text-left">Stock</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((item, index) => (
              <motion.tr
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{item.id}</td>
                <td className="py-3 px-4">{item.name}</td>
                <td className="py-3 px-4">{item.category}</td>
                <td className="py-3 px-4">{item.price}</td>
                <td className="py-3 px-4">{item.stock}</td>
                <td className="py-3 px-4">
                  <span className={`py-1 px-3 rounded-full text-sm ${getStatusColor(item.status)}`}>
                    {item.status}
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

export default InventoryPage;
