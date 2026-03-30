
'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { FiPlayCircle, FiCheckCircle, FiTrendingUp, FiSend } from 'react-icons/fi';

const WorkflowPage = () => {
  const workflowSteps = [
    { title: 'Start', description: 'Initiate the process', icon: <FiPlayCircle /> },
    { title: 'Approval', description: 'Get necessary approvals', icon: <FiCheckCircle /> },
    { title: 'Execution', description: 'Carry out the tasks', icon: <FiTrendingUp /> },
    { title: 'Completion', description: 'Finalize and notify', icon: <FiSend /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-4 md:p-6 lg:p-8"
    >
      <h1 className="text-2xl md:text-3xl font-bold mb-2">Business Process Workflow</h1>
      <p className="text-gray-600 mb-8">Visualize and understand our automated business processes.</p>
      <div className="relative">
        {/* The connecting line */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {workflowSteps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white rounded-lg shadow-lg p-6 text-center z-10 hover:shadow-2xl transition-shadow"
            >
              <div className="text-4xl text-blue-500 mb-4 mx-auto w-fit">{step.icon}</div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-gray-500">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default WorkflowPage;
