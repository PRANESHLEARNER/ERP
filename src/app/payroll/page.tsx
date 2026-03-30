
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const PayrollPage = () => {
  const employees = [
    { id: 1, name: 'Rajesh Gupta', role: 'Sales Manager', salary: '₹75,000', payDate: '2023-10-31', status: 'Paid' },
    { id: 2, name: 'Pooja Desai', role: 'Accountant', salary: '₹60,000', payDate: '2023-10-31', status: 'Paid' },
    { id: 3, name: 'Suresh Yadav', role: 'Software Engineer', salary: '₹80,000', payDate: '2023-10-31', status: 'Paid' },
    { id: 4, name: 'Meena Kumari', role: 'HR Manager', salary: '₹70,000', payDate: '2023-11-30', status: 'Pending' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'text-green-600 bg-green-100';
      case 'Pending': return 'text-yellow-600 bg-yellow-100';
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
        <h1 className="text-2xl md:text-3xl font-bold">Payroll</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
          Run Payroll
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Employee ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-left">Salary</th>
              <th className="py-3 px-4 text-left">Pay Date</th>
              <th className="py-3 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <motion.tr
                key={employee.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{employee.id}</td>
                <td className="py-3 px-4">{employee.name}</td>
                <td className="py-3 px-4">{employee.role}</td>
                <td className="py-3 px-4">{employee.salary}</td>
                <td className="py-3 px-4">{employee.payDate}</td>
                <td className="py-3 px-4">
                  <span className={`py-1 px-3 rounded-full text-sm ${getStatusColor(employee.status)}`}>
                    {employee.status}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default PayrollPage;
