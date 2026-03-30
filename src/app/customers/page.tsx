
'use client'

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';

const CustomersPage = () => {
  const initialCustomers = [
    { id: 1, name: 'Priya Sharma', company: 'Innovate Solutions', email: 'priya.sharma@innovate.com', phone: '9876543210', lastContact: '2023-10-05', notes: 'Interested in our premium package.' },
    { id: 2, name: 'Rahul Kumar', company: 'Tech Giants', email: 'rahul.kumar@techgiants.com', phone: '8765432109', lastContact: '2023-10-02', notes: 'Needs a follow-up call next week.' },
    { id: 3, name: 'Anjali Singh', company: 'Creative Designs', email: 'anjali.singh@creativedesigns.com', phone: '7654321098', lastContact: '2023-09-28', notes: 'Met at the conference.' },
    { id: 4, name: 'Vikram Mehta', company: 'Data Weavers', email: 'vikram.mehta@dataweavers.com', phone: '6543210987', lastContact: '2023-10-04', notes: 'Sent the proposal.' },
    { id: 5, name: 'Sunita Rao', company: 'Health First', email: 'sunita.rao@healthfirst.com', phone: '5432109876', lastContact: '2023-10-01', notes: 'Awaiting feedback on the demo.' },
  ];

  const [customers] = useState(initialCustomers);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = useMemo(() => {
    if (!searchTerm) return customers;
    const term = searchTerm.toLowerCase();
    return customers.filter(customer => 
      customer.name.toLowerCase().includes(term) || 
      customer.company.toLowerCase().includes(term) || 
      customer.email.toLowerCase().includes(term)
    );
  }, [searchTerm, customers]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Customers</h1>
        <div className="relative">
          <FiSearch className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg shadow-sm w-64"
          />
            {searchTerm && <FiX onClick={() => setSearchTerm('')} className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-400 cursor-pointer"/>}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer, index) => (
          <motion.div
            key={customer.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h2 className="text-xl font-bold mb-2">{customer.name}</h2>
            <p className="text-gray-600 mb-4">{customer.company}</p>
            <div className="text-sm text-gray-500 space-y-2">
              <p><span className="font-semibold">Email:</span> <a href={`mailto:${customer.email}`} className='text-blue-500 hover:underline'>{customer.email}</a></p>
              <p><span className="font-semibold">Phone:</span> {customer.phone}</p>
              <p><span className="font-semibold">Last Contact:</span> {customer.lastContact}</p>
              <p className="mt-2"><span className="font-semibold">Notes:</span> {customer.notes}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default CustomersPage;
