import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function withAuth(Component) {
  return function Protected(props) {
    const auth = useAuth();
    const location = useLocation();
    if (auth.loading) return null;
    if (!auth.isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
    return <Component {...props} />;
  };
}


