
import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center">
      <div>
        <h2 className="text-xl font-semibold">Dashboard</h2>
      </div>
      <div>
        <p>Welcome, User!</p>
      </div>
    </header>
  );
};

export default Header;
