
'use client'

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiFilter, FiX, FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AccountingPage = () => {
  const initialTransactions = [
    { id: 1, date: '2023-10-01', description: 'Office Supplies', amount: 5000, type: 'Expense' },
    { id: 2, date: '2023-10-01', description: 'Sales Revenue', amount: 50000, type: 'Income' },
    { id: 3, date: '2023-10-02', description: 'Client Payment', amount: 25000, type: 'Income' },
    { id: 4, date: '2023-10-03', description: 'Rent Payment', amount: 20000, type: 'Expense' },
    { id: 5, date: '2023-10-05', description: 'Software Subscription', amount: 1500, type: 'Expense' },
    { id: 6, date: '2023-10-06', description: 'Consulting Fee', amount: 15000, type: 'Income' },
  ];

  const [transactions, setTransactions] = useState(initialTransactions);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalRevenue, totalExpenses, netIncome, chartData } = useMemo(() => {
    let revenue = 0;
    let expenses = 0;
    const monthlyData: { [key: string]: { income: number, expense: number } } = {};

    transactions.forEach(t => {
      const month = new Date(t.date).toLocaleString('default', { month: 'short' });
      if (!monthlyData[month]) {
        monthlyData[month] = { income: 0, expense: 0 };
      }

      if (t.type === 'Income') {
        revenue += t.amount;
        monthlyData[month].income += t.amount;
      } else {
        expenses += t.amount;
        monthlyData[month].expense += t.amount;
      }
    });

    const chart = Object.keys(monthlyData).map(month => ({
      month,
      Income: monthlyData[month].income,
      Expense: monthlyData[month].expense,
    }));

    return { totalRevenue: revenue, totalExpenses: expenses, netIncome: revenue - expenses, chartData: chart };
  }, [transactions]);

  const filteredTransactions = transactions.filter(t => filter === 'All' || t.type === filter);
  
  const handleAddTransaction = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const description = (form.elements.namedItem('description') as HTMLInputElement).value;
      const amount = parseFloat((form.elements.namedItem('amount') as HTMLInputElement).value);
      const type = (form.elements.namedItem('type') as HTMLSelectElement).value;
      const date = new Date().toISOString().split('T')[0]; // Use today's date

      const newTransaction = { id: transactions.length + 1, date, description, amount, type };
      setTransactions([...transactions, newTransaction]);
      setIsModalOpen(false);
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-4 md:p-6 lg:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Financial Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiTrendingUp className="text-3xl text-green-500 mr-4" /><div><p className="text-sm text-gray-500">Total Revenue</p><p className="text-2xl font-bold">₹{totalRevenue.toLocaleString('en-IN')}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiTrendingDown className="text-3xl text-red-500 mr-4" /><div><p className="text-sm text-gray-500">Total Expenses</p><p className="text-2xl font-bold">₹{totalExpenses.toLocaleString('en-IN')}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiDollarSign className="text-3xl text-blue-500 mr-4" /><div><p className="text-sm text-gray-500">Net Income</p><p className="text-2xl font-bold">₹{netIncome.toLocaleString('en-IN')}</p></div></div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl font-bold mb-4">Income vs. Expense Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`} />
            <Legend />
            <Line type="monotone" dataKey="Income" stroke="#10B981" strokeWidth={2} />
            <Line type="monotone" dataKey="Expense" stroke="#EF4444" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Transactions</h2>
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2"><FiFilter className="text-gray-500" /><select onChange={(e) => setFilter(e.target.value)} className="border rounded-lg p-2"><option value="All">All</option><option value="Income">Income</option><option value="Expense">Expense</option></select></div>
            <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center"><FiPlus className="mr-2" /> Add</button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-left">Description</th>
              <th className="py-3 px-4 text-right">Amount</th>
              <th className="py-3 px-4 text-center">Type</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map(t => (
              <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">{t.date}</td>
                <td className="py-3 px-4 font-medium">{t.description}</td>
                <td className={`py-3 px-4 text-right font-semibold ${t.type === 'Income' ? 'text-green-600' : 'text-red-600'}`}>₹{t.amount.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4 text-center"><span className={`px-3 py-1 text-xs font-bold rounded-full ${t.type === 'Income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{t.type}</span></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold">New Transaction</h2><button onClick={() => setIsModalOpen(false)}><FiX /></button></div>
            <form onSubmit={handleAddTransaction}>
              <div className="grid grid-cols-1 gap-4">
                <input type="text" name="description" placeholder="Description" className="w-full border rounded-lg p-2" required />
                <input type="number" name="amount" placeholder="Amount" className="w-full border rounded-lg p-2" required />
                <select name="type" className="w-full border rounded-lg p-2" required><option value="Income">Income</option><option value="Expense">Expense</option></select>
              </div>
              <div className="flex justify-end mt-6"><button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">Add Transaction</button></div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AccountingPage;
