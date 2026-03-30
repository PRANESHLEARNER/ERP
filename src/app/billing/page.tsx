
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const BillingPage = () => {
  const invoices = [
    { id: 'INV-001', customer: 'Priya Sharma', amount: '₹15,000', status: 'Paid', date: '2023-09-15', dueDate: '2023-10-15' },
    { id: 'INV-002', customer: 'Rahul Kumar', amount: '₹25,000', status: 'Pending', date: '2023-09-20', dueDate: '2023-10-20' },
    { id: 'INV-003', customer: 'Anjali Singh', amount: '₹10,000', status: 'Paid', date: '2023-09-25', dueDate: '2023-10-25' },
    { id: 'INV-004', customer: 'Sanjay Verma', amount: '₹30,000', status: 'Overdue', date: '2023-08-10', dueDate: '2023-09-10' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'text-green-600 bg-green-100';
      case 'Pending': return 'text-yellow-600 bg-yellow-100';
      case 'Overdue': return 'text-red-600 bg-red-100';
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
        <h1 className="text-2xl md:text-3xl font-bold">Billing</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          New Invoice
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Invoice ID</th>
              <th className="py-3 px-4 text-left">Customer</th>
              <th className="py-3 px-4 text-left">Amount</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Due Date</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice, index) => (
              <motion.tr
                key={invoice.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{invoice.id}</td>
                <td className="py-3 px-4">{invoice.customer}</td>
                <td className="py-3 px-4">{invoice.amount}</td>
                <td className="py-3 px-4">
                  <span className={`py-1 px-3 rounded-full text-sm ${getStatusColor(invoice.status)}`}>
                    {invoice.status}
                  </span>
                </td>
                <td className="py-3 px-4">{invoice.date}</td>
                <td className="py-3 px-4">{invoice.dueDate}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default BillingPage;
