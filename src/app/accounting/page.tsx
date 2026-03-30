
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const AccountingPage = () => {
  const transactions = [
    { id: 1, date: '2023-10-01', description: 'Office Supplies', debit: '₹5,000', credit: '' },
    { id: 2, date: '2023-10-01', description: 'Sales Revenue', debit: '', credit: '₹50,000' },
    { id: 3, date: '2023-10-02', description: 'Client Payment', debit: '', credit: '₹25,000' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-6">Accounting</h1>
      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 border-b">Date</th>
            <th className="py-2 px-4 border-b">Description</th>
            <th className="py-2 px-4 border-b">Debit</th>
            <th className="py-2 px-4 border-b">Credit</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <motion.tr
              key={transaction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="hover:bg-gray-100"
            >
              <td className="py-2 px-4 border-b">{transaction.date}</td>
              <td className="py-2 px-4 border-b">{transaction.description}</td>
              <td className="py-2 px-4 border-b">{transaction.debit}</td>
              <td className="py-2 px-4 border-b">{transaction.credit}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default AccountingPage;
