
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const BillingPage = () => {
  const invoices = [
    { id: 'INV-001', customer: 'Priya Sharma', amount: '₹15,000', status: 'Paid' },
    { id: 'INV-002', customer: 'Rahul Kumar', amount: '₹25,000', status: 'Pending' },
    { id: 'INV-003', customer: 'Anjali Singh', amount: '₹10,000', status: 'Paid' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-6">Billing</h1>
      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 border-b">Invoice ID</th>
            <th className="py-2 px-4 border-b">Customer</th>
            <th className="py-2 px-4 border-b">Amount</th>
            <th className="py-2 px-4 border-b">Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice, index) => (
            <motion.tr
              key={invoice.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="hover:bg-gray-100"
            >
              <td className="py-2 px-4 border-b">{invoice.id}</td>
              <td className="py-2 px-4 border-b">{invoice.customer}</td>
              <td className="py-2 px-4 border-b">{invoice.amount}</td>
              <td className="py-2 px-4 border-b">{invoice.status}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default BillingPage;
