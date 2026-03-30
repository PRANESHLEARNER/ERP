
'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPackage } from 'react-icons/fi';

const InventoryPage = () => {
  const initialInventory = [
    { id: 1, name: 'Laptops', category: 'Electronics', supplier: 'Dell', quantity: 50, reorderLevel: 20, lastUpdated: '2023-10-10' },
    { id: 2, name: 'Keyboards', category: 'Accessories', supplier: 'Logitech', quantity: 15, reorderLevel: 10, lastUpdated: '2023-10-08' },
    { id: 3, name: 'Monitors', category: 'Electronics', supplier: 'Samsung', quantity: 30, reorderLevel: 15, lastUpdated: '2023-10-12' },
    { id: 4, name: 'Mice', category: 'Accessories', supplier: 'Razer', quantity: 5, reorderLevel: 10, lastUpdated: '2023-10-11' },
    { id: 5, name: 'Printers', category: 'Office Equipment', supplier: 'HP', quantity: 25, reorderLevel: 10, lastUpdated: '2023-10-09' },
  ];

  const [inventory] = useState(initialInventory);

  const getStockStatus = (quantity: number, reorderLevel: number) => {
    if (quantity <= reorderLevel) {
      return <span className="text-red-500 font-semibold">Low Stock</span>;
    } else if (quantity <= reorderLevel + 5) {
      return <span className="text-yellow-500 font-semibold">Reorder Soon</span>;
    } else {
      return <span className="text-green-500 font-semibold">In Stock</span>;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Inventory</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {inventory.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">{item.name}</h2>
              <FiPackage className="w-8 h-8 text-gray-400" />
            </div>
            <div className="text-sm text-gray-600 space-y-2">
              <p><span className="font-semibold">Category:</span> {item.category}</p>
              <p><span className="font-semibold">Supplier:</span> {item.supplier}</p>
              <p><span className="font-semibold">Quantity:</span> {item.quantity}</p>
              <p><span className="font-semibold">Status:</span> {getStockStatus(item.quantity, item.reorderLevel)}</p>
              <p><span className="font-semibold">Last Updated:</span> {item.lastUpdated}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default InventoryPage;
