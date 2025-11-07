import React from 'react';
import { NavLink } from 'react-router-dom';

const linkClass = ({ isActive }) =>
  `block px-3 py-2 rounded-md text-sm transition-colors hover:bg-gray-100 dark:hover:bg-gray-700 ${isActive ? 'bg-gray-200 dark:bg-gray-700 font-medium' : ''}`;

export default function Sidebar() {
  return (
    <aside className="border-r bg-white dark:bg-gray-900/50 pt-4 min-h-[calc(100vh-56px)]">
      <div className="px-3 text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">Navigation</div>
      <nav className="flex flex-col gap-1 px-2">
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
        <NavLink to="/tasks" className={linkClass}>Tasks</NavLink>
        <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
        <NavLink to="/settings" className={linkClass}>Settings</NavLink>
      </nav>
    </aside>
  );
}

