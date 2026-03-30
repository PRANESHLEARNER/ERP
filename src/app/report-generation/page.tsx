
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const ReportGenerationPage = () => {
  const reports = [
    { id: 1, name: 'Monthly Sales Report', date: '2023-10-01', format: 'PDF', description: 'A detailed summary of all sales transactions for the month of September.' },
    { id: 2, name: 'Inventory Stock Report', date: '2023-10-02', format: 'Excel', description: 'Current stock levels for all products in the inventory.' },
    { id: 3, name: 'Customer Feedback Report', date: '2023-10-03', format: 'CSV', description: 'A compilation of customer feedback and ratings from various channels.' },
    { id: 4, name: 'Quarterly Financial Summary', date: '2023-10-04', format: 'PDF', description: 'A summary of the company\'s financial performance in the last quarter.' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }} 
      className="p-4 md:p-6 lg:p-8"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Report Generation</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start">
                <h2 className="text-xl font-bold mb-2">{report.name}</h2>
                <span className="text-sm font-semibold text-gray-500 bg-gray-200 py-1 px-2 rounded">{report.format}</span>
              </div>
              <p className="text-gray-600 mb-2">Last Generated: {report.date}</p>
              <p className="text-gray-700">{report.description}</p>
            </div>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shadow-md self-start">
              Generate
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ReportGenerationPage;
