import React from 'react';
import { useForm } from 'react-hook-form';
import { register as apiRegister } from '../api/auth.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const { register, handleSubmit } = useForm();
  const auth = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    try {
      const { user, token } = await apiRegister(values);
      auth.login(user, token);
      navigate('/dashboard', { replace: true });
    } catch (e) {
      alert('Registration failed');
    }
  };

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="text-2xl font-semibold tracking-tight mb-6">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm">
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Name" {...register('name')} />
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Email" type="email" {...register('email')} />
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Password" type="password" {...register('password')} />
        <button className="h-9 px-4 bg-gray-900 text-white rounded-md" type="submit">Register</button>
      </form>
      <div className="text-sm mt-3">Have an account? <Link to="/login" className="underline">Login</Link></div>
    </div>
  );
}

