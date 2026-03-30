
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const WorkflowPage = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Sample Workflow</h1>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-6 rounded-lg shadow-md"
      >
        <p>This is a placeholder for the workflow visualization.</p>
      </motion.div>
    </div>
  );
};

export default WorkflowPage;
