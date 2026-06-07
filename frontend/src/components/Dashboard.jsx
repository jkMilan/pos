import React from 'react';
import Inventory from './Inventory';

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center bg-gray-800 p-6 rounded-lg border border-gray-700 shadow-xl mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-white">POS MANAGEMENT SYSTEM</h1>
            <p className="text-gray-400 text-sm mt-1">
              Logged in as: <span className="text-white font-medium">{user?.name}</span> ({user?.role})
            </p>
          </div>
          <button 
            onClick={handleLogout}
            className="mt-4 md:mt-0 px-6 py-2 bg-red-600 hover:bg-red-700 transition rounded text-sm font-semibold uppercase tracking-wider"
          >
            Sign Out
          </button>
        </div>

        {/* Load the Inventory Component Here */}
        <Inventory /> 
      </div>
    </div>
  );
}