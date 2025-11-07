import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">404 - Not Found</h1>
      <Link to="/" className="underline">Go home</Link>
    </div>
  );
}


