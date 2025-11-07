import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-10 border-b backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 dark:bg-gray-900/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link to="/" className="font-semibold tracking-tight">Task Manager</Link>
        <div className="flex items-center gap-3">
          <button onClick={toggle} className="h-9 px-3 text-sm border rounded-md">
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          {isAuthenticated ? (
            <>
              <span className="text-sm hidden sm:inline">{user?.name}</span>
              <Link to="/settings" className="h-9 px-3 text-sm border rounded-md">Settings</Link>
              <button onClick={logout} className="h-9 px-3 text-sm bg-gray-900 text-white rounded-md">Logout</button>
            </>
          ) : (
            <Link to="/login" className="h-9 px-3 text-sm bg-gray-900 text-white rounded-md">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
}

