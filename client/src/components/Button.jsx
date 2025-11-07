import React from 'react';
import clsx from 'clsx';

export default function Button({ as: Comp = 'button', className, variant = 'primary', size = 'md', ...props }) {
  const base = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const sizes = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-9 px-4 text-sm',
    lg: 'h-10 px-5',
  };
  const variants = {
    primary: 'bg-gray-900 text-white hover:bg-black focus:ring-gray-400 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100 dark:focus:ring-gray-600',
    outline: 'border border-gray-300 hover:bg-gray-100 text-gray-900 dark:border-gray-700 dark:text-gray-100 dark:hover:bg-gray-800',
    subtle: 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
  };
  return <Comp className={clsx(base, sizes[size], variants[variant], className)} {...props} />;
}


