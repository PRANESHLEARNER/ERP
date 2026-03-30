
'use client'

import React, { useState } from 'react';
import HamburgerIcon from '@/components/icons/Hamburger';

const Header = () => {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="flex items-center">
        <div className="md:hidden">
          <button onClick={() => setIsNavOpen(!isNavOpen)} className="p-2">
            <HamburgerIcon className="w-6 h-6 text-gray-800" />
          </button>
        </div>
        <h2 className="text-xl font-semibold ml-4">Dashboard</h2>
      </div>
      <div>
        <p>Welcome, User!</p>
      </div>
    </header>
  );
};

export default Header;
