
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const AccountingPage = () => {
  const transactions = [
    { id: 1, date: '2023-10-01', description: 'Office Supplies', debit: '₹5,000', credit: '', type: 'Expense' },
    { id: 2, date: '2023-10-01', description: 'Sales Revenue', debit: '', credit: '₹50,000', type: 'Income' },
    { id: 3, date: '2023-10-02', description: 'Client Payment', debit: '', credit: '₹25,000', type: 'Income' },
    { id: 4, date: '2023-10-03', description: 'Rent Payment', debit: '₹20,000', credit: '', type: 'Expense' },
  ];

  const getTypeColor = (type: string) => {
    return type === 'Income' ? 'text-green-600' : 'text-red-600';
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Accounting</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Add Transaction
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-left">Debit</th>
              <th className="py-3 px-4 text-left">Credit</th>
              <th className="py-3 px-4 text-left">Type</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <motion.tr
                key={transaction.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{transaction.date}</td>
                <td className="py-3 px-4">{transaction.description}</td>
                <td className={`py-3 px-4 ${getTypeColor('Expense')}`}>{transaction.debit}</td>
                <td className={`py-3 px-4 ${getTypeColor('Income')}`}>{transaction.credit}</td>
                <td className="py-3 px-4">{transaction.type}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default AccountingPage;
