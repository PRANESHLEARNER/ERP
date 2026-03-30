
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const PayrollPage = () => {
  const employees = [
    { id: 1, name: 'Rajesh Gupta', role: 'Sales Manager', salary: '₹75,000' },
    { id: 2, name: 'Pooja Desai', role: 'Accountant', salary: '₹60,000' },
    { id: 3, name: 'Suresh Yadav', role: 'Software Engineer', salary: '₹80,000' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-6">Payroll</h1>
      <table className="min-w-full bg-white rounded-lg shadow-md">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-2 px-4 border-b">Employee ID</th>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Role</th>
            <th className="py-2 px-4 border-b">Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, index) => (
            <motion.tr
              key={employee.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="hover:bg-gray-100"
            >
              <td className="py-2 px-4 border-b">{employee.id}</td>
              <td className="py-2 px-4 border-b">{employee.name}</td>
              <td className="py-2 px-4 border-b">{employee.role}</td>
              <td className="py-2 px-4 border-b">{employee.salary}</td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
};

export default PayrollPage;
