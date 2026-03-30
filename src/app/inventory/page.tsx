
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const InventoryPage = () => {
  const inventoryItems = [
    { id: 1, name: 'Product A', sku: 'PA-001', quantity: 150, price: '19.99', supplier: 'Supplier X' },
    { id: 2, name: 'Product B', sku: 'PB-002', quantity: 200, price: '29.99', supplier: 'Supplier Y' },
    { id: 3, name: 'Product C', sku: 'PC-003', quantity: 75, price: '9.99', supplier: 'Supplier X' },
  ];

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Inventory</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Product Name</th>
              <th className="py-2 px-4 border-b">SKU</th>
              <th className="py-2 px-4 border-b">Quantity</th>
              <th className="py-2 px-4 border-b">Price</th>
              <th className="py-2 px-4 border-b">Supplier</th>
            </tr>
          </thead>
          <motion.tbody
            initial="hidden"
            animate="visible"
            variants={{
                visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {inventoryItems.map((item) => (
              <motion.tr
                key={item.id}
                variants={rowVariants}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(240, 240, 240, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer"
              >
                <td className="py-2 px-4 border-b text-center">{item.name}</td>
                <td className="py-2 px-4 border-b text-center">{item.sku}</td>
                <td className="py-2 px-4 border-b text-center">{item.quantity}</td>
                <td className="py-2 px-4 border-b text-center">${item.price}</td>
                <td className="py-2 px-4 border-b text-center">{item.supplier}</td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
};

export default InventoryPage;
