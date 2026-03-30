
'use client'

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ProductManagementPage = () => {
  const [products] = useState([
    { id: 1, name: 'Santoor Soap', category: 'Toiletries', price: '₹40', stock: 100, supplier: 'Wipro Enterprises' },
    { id: 2, name: 'Parle-G Biscuits', category: 'Snacks', price: '₹10', stock: 500, supplier: 'Parle Products' },
    { id: 3, name: 'Tata Tea', category: 'Beverages', price: '₹200', stock: 200, supplier: 'Tata Consumer Products' },
    { id: 4, name: 'Amul Butter', category: 'Dairy', price: '₹50', stock: 150, supplier: 'Amul' },
    { id: 5, name: 'Maggi Noodles', category: 'Snacks', price: '₹12', stock: 300, supplier: 'Nestle' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-0">Product Management</h1>
        <div className="flex flex-col md:flex-row items-center">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full md:w-64 p-2 border rounded-lg shadow-sm mb-2 md:mb-0 md:mr-4"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md">
            Add Product
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md overflow-x-auto">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-200">
            <tr>
              <th className="py-3 px-4 text-left">Product ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Category</th>
              <th className="py-3 px-4 text-left">Price</th>
              <th className="py-3 px-4 text-left">Stock</th>
              <th className="py-3 px-4 text-left">Supplier</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product, index) => (
              <motion.tr
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="hover:bg-gray-100 border-b"
              >
                <td className="py-3 px-4">{product.id}</td>
                <td className="py-3 px-4">{product.name}</td>
                <td className="py-3 px-4">{product.category}</td>
                <td className="py-3 px-4">{product.price}</td>
                <td className="py-3 px-4">{product.stock}</td>
                <td className="py-3 px-4">{product.supplier}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ProductManagementPage;
