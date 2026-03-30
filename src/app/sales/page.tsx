
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const SalesPage = () => {
  const sales = [
    { id: 1, customer: 'Kavita Singh', product: 'Santoor Soap', quantity: 5, total: '₹200' },
    { id: 2, customer: 'Amit Patel', product: 'Parle-G Biscuits', quantity: 20, total: '₹200' },
    { id: 3, customer: 'Sunita Rao', product: 'Tata Tea', quantity: 2, total: '₹400' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-6">Sales</h1>
      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 border-b">Order ID</th>
            <th className="py-2 px-4 border-b">Customer</th>
            <th className="py-2 px-4 border-b">Product</th>
            <th className="py-2 px-4 border-b">Quantity</th>
            <th className="py-2 px-4 border-b">Total</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale, index) => (
            <motion.tr
              key={sale.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="hover:bg-gray-100"
            >
              <td className="py-2 px-4 border-b">{sale.id}</td>
              <td className="py-2 px-4 border-b">{sale.customer}</td>
              <td className="py-2 px-4 border-b">{sale.product}</td>
              <td className="py-2 px-4 border-b">{sale.quantity}</td>
              <td className="py-2 px-4 border-b">{sale.total}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default SalesPage;
