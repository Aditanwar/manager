import React from 'react';
import clsx from 'clsx';

export default function Card({ className, children }) {
  return (
    <div className={clsx('bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm', className)}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children }) {
  return <div className={clsx('px-4 py-3 border-b border-gray-200 dark:border-gray-700', className)}>{children}</div>;
}

export function CardTitle({ className, children }) {
  return <h3 className={clsx('text-base font-semibold', className)}>{children}</h3>;
}

export function CardContent({ className, children }) {
  return <div className={clsx('px-4 py-4', className)}>{children}</div>;
}


