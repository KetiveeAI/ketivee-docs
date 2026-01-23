'use client';

import { useAuth } from '@/contexts/AuthContext';
import React from 'react';

const AuthStatus = () => {
  const { user, login, logout } = useAuth();

  const handleLogin = () => {
    // In a real app, this would involve a form and API call.
    // For now, we'll just log in a mock user.
    login('DemoUser');
  };

  return (
    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
      {user ? (
        <div className="text-center">
          <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Welcome, <span className="font-semibold">{user.name}</span>!</p>
          <button 
            onClick={logout} 
            className="w-full bg-red-500 text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors text-sm"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="text-center">
           <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Login to post.</p>
          <button 
            onClick={handleLogin} 
            className="w-full bg-purple-600 text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-purple-700 transition-colors text-sm"
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
};

export default AuthStatus;
