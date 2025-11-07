import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Loader from './components/Loader.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import withAuth from './components/withAuth.jsx';

const Dashboard = lazy(() => import('./routes/Dashboard.jsx'));
const Tasks = lazy(() => import('./routes/Tasks.jsx'));
const Analytics = lazy(() => import('./routes/Analytics.jsx'));
const Settings = lazy(() => import('./routes/Settings.jsx'));
const Login = lazy(() => import('./routes/Login.jsx'));
const Register = lazy(() => import('./routes/Register.jsx'));
const NotFound = lazy(() => import('./routes/NotFound.jsx'));

const ProtectedDashboard = withAuth(Dashboard);
const ProtectedTasks = withAuth(Tasks);
const ProtectedAnalytics = withAuth(Analytics);
const ProtectedSettings = withAuth(Settings);

export default function App() {
  return (
    <div className="min-h-screen grid grid-rows-[auto,1fr] bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
      <Navbar />
      <div className="grid grid-cols-[240px,1fr]">
        <Sidebar />
        <main className="p-6">
          <div className="max-w-7xl mx-auto">
          <ErrorBoundary>
            <Suspense fallback={<Loader />}> 
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<ProtectedDashboard />} />
                <Route path="/tasks" element={<ProtectedTasks />} />
                <Route path="/analytics" element={<ProtectedAnalytics />} />
                <Route path="/settings" element={<ProtectedSettings />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
          </div>
        </main>
      </div>
    </div>
  );
}

