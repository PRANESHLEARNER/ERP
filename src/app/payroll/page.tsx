
'use client'

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiFilter, FiX, FiUsers, FiDollarSign } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const PayrollPage = () => {
  const initialEmployees = [
    { id: 1, name: 'Rajesh Gupta', role: 'Sales Manager', department: 'Sales', salary: 75000, payDate: '2023-10-31', status: 'Paid' },
    { id: 2, name: 'Pooja Desai', role: 'Accountant', department: 'Finance', salary: 60000, payDate: '2023-10-31', status: 'Paid' },
    { id: 3, name: 'Suresh Yadav', role: 'Software Engineer', department: 'Engineering', salary: 80000, payDate: '2023-10-31', status: 'Paid' },
    { id: 4, name: 'Meena Kumari', role: 'HR Manager', department: 'HR', salary: 70000, payDate: '2023-11-30', status: 'Pending' },
  ];

  const [employees, setEmployees] = useState(initialEmployees);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalPayrollCost, totalEmployees, averageSalary, departmentCosts } = useMemo(() => {
    const totalCost = employees.reduce((acc, emp) => acc + emp.salary, 0);
    const numEmployees = employees.length;
    const avgSalary = numEmployees > 0 ? totalCost / numEmployees : 0;
    const deptCosts: { [key: string]: number } = {};

    employees.forEach(e => {
      if (!deptCosts[e.department]) {
        deptCosts[e.department] = 0;
      }
      deptCosts[e.department] += e.salary;
    });

    const chartData = Object.keys(deptCosts).map(department => ({
      department,
      Cost: deptCosts[department],
    }));

    return { totalPayrollCost: totalCost, totalEmployees: numEmployees, averageSalary: avgSalary, departmentCosts: chartData };
  }, [employees]);

  const filteredEmployees = employees.filter(e => filter === 'All' || e.status === filter);
  
  const handleAddEmployee = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const name = (form.elements.namedItem('name') as HTMLInputElement).value;
      const role = (form.elements.namedItem('role') as HTMLInputElement).value;
      const department = (form.elements.namedItem('department') as HTMLInputElement).value;
      const salary = parseFloat((form.elements.namedItem('salary') as HTMLInputElement).value);
      const payDate = new Date().toISOString().split('T')[0]; // Simplified for example

      const newEmployee = { id: employees.length + 1, name, role, department, salary, payDate, status: 'Pending' };
      setEmployees([...employees, newEmployee]);
      setIsModalOpen(false);
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-4 md:p-6 lg:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Payroll Management</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiDollarSign className="text-3xl text-green-500 mr-4" /><div><p className="text-sm text-gray-500">Total Payroll Cost</p><p className="text-2xl font-bold">₹{totalPayrollCost.toLocaleString('en-IN')}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiUsers className="text-3xl text-blue-500 mr-4" /><div><p className="text-sm text-gray-500">Total Employees</p><p className="text-2xl font-bold">{totalEmployees}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiDollarSign className="text-3xl text-yellow-500 mr-4" /><div><p className="text-sm text-gray-500">Average Salary</p><p className="text-2xl font-bold">₹{averageSalary.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p></div></div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl font-bold mb-4">Payroll Cost by Department</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={departmentCosts}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="department" />
            <YAxis />
            <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
            <Legend />
            <Bar dataKey="Cost" fill="#3b82f6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Employee Payroll</h2>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2"><FiFilter className="text-gray-500" /><select onChange={(e) => setFilter(e.target.value)} className="border rounded-lg p-2"><option value="All">All</option><option value="Paid">Paid</option><option value="Pending">Pending</option></select></div>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center"><FiPlus className="mr-2" /> Add Employee</button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">Employee ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Role</th>
              <th className="py-3 px-4 text-right">Salary</th>
              <th className="py-3 px-4 text-left">Pay Date</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(employee => (
              <motion.tr key={employee.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">#{employee.id}</td>
                <td className="py-3 px-4 font-medium">{employee.name}</td>
                <td className="py-3 px-4">{employee.role}</td>
                <td className="py-3 px-4 text-right font-semibold">₹{employee.salary.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4">{employee.payDate}</td>
                <td className="py-3 px-4 text-center"><span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(employee.status)}`}>{employee.status}</span></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold">Add New Employee</h2><button onClick={() => setIsModalOpen(false)}><FiX /></button></div>
            <form onSubmit={handleAddEmployee}>
              <div className="grid grid-cols-1 gap-4">
                <input type="text" name="name" placeholder="Employee Name" className="w-full border rounded-lg p-2" required />
                <input type="text" name="role" placeholder="Role" className="w-full border rounded-lg p-2" required />
                <input type="text" name="department" placeholder="Department" className="w-full border rounded-lg p-2" required />
                <input type="number" name="salary" placeholder="Salary" className="w-full border rounded-lg p-2" required />
              </div>
              <div className="flex justify-end mt-6"><button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">Add Employee</button></div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default PayrollPage;
