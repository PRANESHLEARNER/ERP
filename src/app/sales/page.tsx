
'use client'

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiFilter, FiX, FiShoppingCart, FiTrendingUp, FiDollarSign } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import CustomTooltip from '@/components/CustomTooltip';

const SalesPage = () => {
  const initialSales = [
    { id: 1, customer: 'Kavita Singh', product: 'Santoor Soap', quantity: 5, total: 200, date: '2023-10-01', status: 'Completed' },
    { id: 2, customer: 'Amit Patel', product: 'Parle-G Biscuits', quantity: 20, total: 200, date: '2023-10-01', status: 'Completed' },
    { id: 3, customer: 'Sunita Rao', product: 'Tata Tea', quantity: 2, total: 400, date: '2023-10-02', status: 'Processing' },
    { id: 4, customer: 'Rajesh Kumar', product: 'Amul Butter', quantity: 3, total: 150, date: '2023-10-02', status: 'Shipped' },
    { id: 5, customer: 'Priya Sharma', product: 'Maggi Noodles', quantity: 10, total: 120, date: '2023-10-03', status: 'Completed' },
  ];

  const [sales, setSales] = useState(initialSales);
  const [filter, setFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { totalSales, totalOrders, averageOrderValue, salesChartData } = useMemo(() => {
    const total = sales.reduce((acc, sale) => acc + sale.total, 0);
    const orders = sales.length;
    const avg = orders > 0 ? total / orders : 0;
    const monthlySales: { [key: string]: number } = {};

    sales.forEach(s => {
      const month = new Date(s.date).toLocaleString('default', { month: 'short' });
      if (!monthlySales[month]) {
        monthlySales[month] = 0;
      }
      monthlySales[month] += s.total;
    });

    const chartData = Object.keys(monthlySales).map(month => ({
      month,
      Sales: monthlySales[month],
    }));

    return { totalSales: total, totalOrders: orders, averageOrderValue: avg, salesChartData: chartData };
  }, [sales]);

  const filteredSales = sales.filter(s => filter === 'All' || s.status === filter);

  const handleAddSale = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const customer = (form.elements.namedItem('customer') as HTMLInputElement).value;
      const product = (form.elements.namedItem('product') as HTMLInputElement).value;
      const quantity = parseInt((form.elements.namedItem('quantity') as HTMLInputElement).value, 10);
      const total = parseFloat((form.elements.namedItem('total') as HTMLInputElement).value);
      const date = new Date().toISOString().split('T')[0];

      const newSale = { id: sales.length + 1, customer, product, quantity, total, date, status: 'Processing' };
      setSales([...sales, newSale]);
      setIsModalOpen(false);
  }
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Processing': return 'bg-blue-100 text-blue-800';
      case 'Shipped': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="p-4 md:p-6 lg:p-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-6">Sales Performance</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiTrendingUp className="text-3xl text-green-500 mr-4" /><div><p className="text-sm text-gray-500">Total Sales</p><p className="text-2xl font-bold">₹{totalSales.toLocaleString('en-IN')}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiShoppingCart className="text-3xl text-blue-500 mr-4" /><div><p className="text-sm text-gray-500">Total Orders</p><p className="text-2xl font-bold">{totalOrders}</p></div></div>
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center"><FiDollarSign className="text-3xl text-yellow-500 mr-4" /><div><p className="text-sm text-gray-500">Average Order Value</p><p className="text-2xl font-bold">₹{averageOrderValue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p></div></div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl font-bold mb-4">Sales Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesChartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="Sales" stroke="#3b82f6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Recent Sales</h2>
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2"><FiFilter className="text-gray-500" /><select onChange={(e) => setFilter(e.target.value)} className="border rounded-lg p-2"><option value="All">All</option><option value="Completed">Completed</option><option value="Processing">Processing</option><option value="Shipped">Shipped</option></select></div>
            <button onClick={() => setIsModalOpen(true)} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md flex items-center"><FiPlus className="mr-2" /> New Sale</button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left">Order ID</th>
              <th className="py-3 px-4 text-left">Customer</th>
              <th className="py-3 px-4 text-left">Product</th>
              <th className="py-3 px-4 text-left">Quantity</th>
              <th className="py-3 px-4 text-right">Total</th>
              <th className="py-3 px-4 text-left">Date</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredSales.map(sale => (
              <motion.tr key={sale.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b hover:bg-gray-50">
                <td className="py-3 px-4">#{sale.id}</td>
                <td className="py-3 px-4 font-medium">{sale.customer}</td>
                <td className="py-3 px-4">{sale.product}</td>
                <td className="py-3 px-4">{sale.quantity}</td>
                <td className="py-3 px-4 text-right font-semibold">₹{sale.total.toLocaleString('en-IN')}</td>
                <td className="py-3 px-4">{sale.date}</td>
                <td className="py-3 px-4 text-center"><span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(sale.status)}`}>{sale.status}</span></td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-md">
            <div className="flex justify-between items-center mb-6"><h2 className="text-xl font-bold">Record New Sale</h2><button onClick={() => setIsModalOpen(false)}><FiX /></button></div>
            <form onSubmit={handleAddSale}>
              <div className="grid grid-cols-1 gap-4">
                <input type="text" name="customer" placeholder="Customer Name" className="w-full border rounded-lg p-2" required />
                <input type="text" name="product" placeholder="Product" className="w-full border rounded-lg p-2" required />
                <input type="number" name="quantity" placeholder="Quantity" className="w-full border rounded-lg p-2" required />
                <input type="number" name="total" placeholder="Total Amount" className="w-full border rounded-lg p-2" required />
              </div>
              <div className="flex justify-end mt-6"><button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">Add Sale</button></div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default SalesPage;
