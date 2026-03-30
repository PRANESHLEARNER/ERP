
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const CustomersPage = () => {
  const customers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', address: '123 Main St' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '987-654-3210', address: '456 Oak Ave' },
  ];

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Customers</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <table className="min-w-full">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Name</th>
              <th className="py-2 px-4 border-b">Email</th>
              <th className="py-2 px-4 border-b">Phone</th>
              <th className="py-2 px-4 border-b">Address</th>
            </tr>
          </thead>
          <motion.tbody
            initial="hidden"
            animate="visible"
            variants={{
                visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {customers.map((customer) => (
              <motion.tr
                key={customer.id}
                variants={rowVariants}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(240, 240, 240, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="cursor-pointer"
              >
                <td className="py-2 px-4 border-b text-center">{customer.name}</td>
                <td className="py-2 px-4 border-b text-center">{customer.email}</td>
                <td className="py-2 px-4 border-b text-center">{customer.phone}</td>
                <td className="py-2 px-4 border-b text-center">{customer.address}</td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomersPage;
