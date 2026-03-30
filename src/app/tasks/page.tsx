
'use client'

import React from 'react';
import { motion } from 'framer-motion';

const TasksPage = () => {
  const tasks = {
    todo: [{ id: 1, title: 'Task 1' }, { id: 2, title: 'Task 2' }],
    inProgress: [{ id: 3, title: 'Task 3' }],
    done: [{ id: 4, title: 'Task 4' }],
  };

  const columnVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, staggerChildren: 0.2 } }
  };

  const taskVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Task Board</h1>
      <motion.div
        className="grid grid-cols-3 gap-6"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <motion.div variants={columnVariants} className="bg-gray-200 p-4 rounded-lg">
          <h2 className="font-bold mb-4">To Do</h2>
          {tasks.todo.map(task => (
            <motion.div
              key={task.id}
              variants={taskVariants}
              whileHover={{ scale: 1.05, boxShadow: '0px 0px 8px rgba(0,0,0,0.2)' }}
              className="bg-white p-2 mb-2 rounded-md shadow-sm cursor-grab"
            >
              {task.title}
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={columnVariants} className="bg-gray-200 p-4 rounded-lg">
          <h2 className="font-bold mb-4">In Progress</h2>
          {tasks.inProgress.map(task => (
            <motion.div
              key={task.id}
              variants={taskVariants}
              whileHover={{ scale: 1.05, boxShadow: '0px 0px 8px rgba(0,0,0,0.2)' }}
              className="bg-white p-2 mb-2 rounded-md shadow-sm cursor-grab"
            >
              {task.title}
            </motion.div>
          ))}
        </motion.div>
        <motion.div variants={columnVariants} className="bg-gray-200 p-4 rounded-lg">
          <h2 className="font-bold mb-4">Done</h2>
          {tasks.done.map(task => (
            <motion.div
              key={task.id}
              variants={taskVariants}
              whileHover={{ scale: 1.05, boxShadow: '0px 0px 8px rgba(0,0,0,0.2)' }}
              className="bg-white p-2 mb-2 rounded-md shadow-sm cursor-grab"
            >
              {task.title}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default TasksPage;
