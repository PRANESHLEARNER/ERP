
import React from 'react';

const Sidebar = () => {
  return (
    <div className="w-64 bg-gray-800 text-white p-5">
      <h1 className="text-2xl font-bold mb-10">ERP & BPA</h1>
      <nav>
        <ul>
          <li className="mb-4"><a href="/dashboard" className="hover:text-gray-300">Dashboard</a></li>
          <li className="mb-4"><a href="/inventory" className="hover:text-gray-300">Inventory</a></li>
          <li className="mb-4"><a href="/customers" className="hover:text-gray-300">Customers</a></li>
          <li className="mb-4"><a href="/workflow" className="hover:text-gray-300">Workflow</a></li>
          <li className="mb-4"><a href="/tasks" className="hover:text-gray-300">Tasks</a></li>
          <li className="mb-4"><a href="/billing" className="hover:text-gray-300">Billing</a></li>
          <li className="mb-4"><a href="/product-management" className="hover:text-gray-300">Product Management</a></li>
          <li className="mb-4"><a href="/report-generation" className="hover:text-gray-300">Report Generation</a></li>
          <li className="mb-4"><a href="/accounting" className="hover:text-gray-300">Accounting</a></li>
          <li className="mb-4"><a href="/sales" className="hover:text-gray-300">Sales</a></li>
          <li><a href="/payroll" className="hover:text-gray-300">Payroll</a></li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
