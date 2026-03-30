
'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiBox, FiUsers, FiDollarSign, FiBarChart2 } from 'react-icons/fi';
import Link from 'next/link';

const LandingPage = () => {
  const featureCards = [
    { icon: <FiBox size={32} />, title: 'Inventory Management', description: 'Track stock levels, manage suppliers, and streamline your supply chain.' },
    { icon: <FiUsers size={32} />, title: 'Customer Relations', description: 'Maintain detailed customer records and improve engagement.' },
    { icon: <FiDollarSign size={32} />, title: 'Billing & Invoicing', description: 'Create and manage invoices with ease, and get paid faster.' },
    { icon: <FiBarChart2 size={32} />, title: 'Insightful Reports', description: 'Generate custom reports to gain valuable business insights.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center py-20 px-4 bg-white shadow-sm"
      >
        <h1 className="text-5xl font-bold mb-4">Streamline Your Business with Our ERP Solution</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">An all-in-one platform to manage your inventory, customers, billing, and more. Built for efficiency and growth.</p>
        <Link href="/dashboard">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
            >
                Get Started <FiArrowRight className="inline ml-2" />
            </motion.button>
        </Link>
      </motion.section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureCards.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="bg-white rounded-lg shadow-md p-8 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-blue-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-blue-600 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-lg mb-8">Join hundreds of businesses already thriving with our powerful ERP solution.</p>
          <Link href="/dashboard">
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-gray-100 transition-colors"
            >
                Explore the Dashboard
            </motion.button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
