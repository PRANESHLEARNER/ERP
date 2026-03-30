
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const ReportGenerationPage = () => {
  const reports = [
    { id: 1, name: 'Monthly Sales Report', date: '2023-10-01' },
    { id: 2, name: 'Inventory Stock Report', date: '2023-10-02' },
    { id: 3, name: 'Customer Feedback Report', date: '2023-10-03' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h1 className="text-3xl font-bold mb-6">Report Generation</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report, index) => (
          <motion.div
            key={report.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <h2 class="text-xl font-bold mb-2">{report.name}</h2>
            <p class="text-gray-600">{report.date}</p>
            <button class="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
              Generate
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ReportGenerationPage;
