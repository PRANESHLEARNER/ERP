
'use client'

import React, { useState } from 'react';
import Link from 'next/link';
import { FiHome, FiArchive, FiUsers, FiBriefcase, FiTool, FiFileText, FiBarChart2, FiDollarSign, FiCreditCard, FiTrendingUp, FiSettings } from 'react-icons/fi';
import HamburgerIcon from '@/components/icons/Hamburger';

const navItems = [
  { href: '/dashboard', icon: <FiHome className="w-6 h-6" />, label: 'Dashboard' },
  { href: '/inventory', icon: <FiArchive className="w-6 h-6" />, label: 'Inventory' },
  { href: '/customers', icon: <FiUsers className="w-6 h-6" />, label: 'Customers' },
  { href: '/workflow', icon: <FiBriefcase className="w-6 h-6" />, label: 'Workflow' },
  { href: '/tasks', icon: <FiTool className="w-6 h-6" />, label: 'Tasks' },
  { href: '/billing', icon: <FiCreditCard className="w-6 h-6" />, label: 'Billing' },
  { href: '/product-management', icon: <FiBarChart2 className="w-6 h-6" />, label: 'Product Management' },
  { href: '/report-generation', icon: <FiFileText className="w-6 h-6" />, label: 'Report Generation' },
  { href: '/accounting', icon: <FiDollarSign className="w-6 h-6" />, label: 'Accounting' },
  { href: '/sales', icon: <FiTrendingUp className="w-6 h-6" />, label: 'Sales' },
  { href: '/payroll', icon: <FiSettings className="w-6 h-6" />, label: 'Payroll' },
];

const Sidebar = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <>
      <div className="md:w-64 bg-gray-800 text-white p-5 hidden md:block">
        <h1 className="text-2xl font-bold mb-10">ERP & BPA</h1>
        <nav>
          <ul>
            {navItems.map((item) => (
              <li key={item.href} className="mb-4">
                <Link href={item.href}>
                  <a className="flex items-center hover:text-gray-300">
                    {item.icon}
                    <span className="ml-3">{item.label}</span>
                  </a>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="md:hidden">
        <button onClick={() => setIsNavOpen(!isNavOpen)} className="p-4">
          <HamburgerIcon className="w-6 h-6 text-gray-800" />
        </button>
      </div>
      {isNavOpen && (
        <div className="md:hidden absolute top-0 left-0 h-full bg-gray-800 text-white p-5 z-10">
          <h1 className="text-2xl font-bold mb-10">ERP & BPA</h1>
          <nav>
            <ul>
              {navItems.map((item) => (
                <li key={item.href} className="mb-4">
                  <Link href={item.href}>
                    <a className="flex items-center hover:text-gray-300">
                      {item.icon}
                      <span className="ml-3">{item.label}</span>
                    </a>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
};

export default Sidebar;
