import React from 'react';
import { useForm } from 'react-hook-form';
import { login as apiLogin } from '../api/auth.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, useLocation, Link } from 'react-router-dom';

export default function Login() {
  const { register, handleSubmit } = useForm();
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const onSubmit = async (values) => {
    try {
      const { user, token } = await apiLogin(values);
      auth.login(user, token);
      navigate(from, { replace: true });
    } catch (e) {
      alert('Invalid credentials');
    }
  };

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold tracking-tight mb-6">Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm">
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Email" type="email" {...register('email')} />
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Password" type="password" {...register('password')} />
        <button className="h-9 px-4 bg-gray-900 text-white rounded-md" type="submit">Login</button>
      </form>
      <div className="text-sm mt-3">No account? <Link to="/register" className="underline">Register</Link></div>
    </div>
  );
}

