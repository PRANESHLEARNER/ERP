
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const CustomersPage = () => {
  const customers = [
    { id: 1, name: 'Priya Sharma', email: 'priya.sharma@example.com', phone: '9876543210', lastContacted: '2023-09-28', company: 'Sharma & Co.' },
    { id: 2, name: 'Rahul Kumar', email: 'rahul.kumar@example.com', phone: '9876543211', lastContacted: '2023-09-25', company: 'Kumar Logistics' },
    { id: 3, name: 'Anjali Singh', email: 'anjali.singh@example.com', phone: '9876543212', lastContacted: '2023-09-30', company: 'Singh Enterprises' },
    { id: 4, name: 'Sanjay Verma', email: 'sanjay.verma@example.com', phone: '9876543213', lastContacted: '2023-09-22', company: 'Verma Industries' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Customers</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Add Customer
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <h2 className="text-xl font-bold mb-2">{customer.name}</h2>
            <p className="text-gray-600 mb-1">{customer.company}</p>
            <p className="text-gray-600 mb-1">{customer.email}</p>
            <p className="text-gray-600 mb-4">{customer.phone}</p>
            <p className="text-sm text-gray-500">Last Contacted: {customer.lastContacted}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CustomersPage;
