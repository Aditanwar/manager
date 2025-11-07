import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  title: yup.string().required(),
  description: yup.string().nullable(),
  priority: yup.string().oneOf(['low', 'medium', 'high']).required(),
});

export default function TaskForm({ onSubmit, defaultValues, submitLabel = 'Save' }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: defaultValues || { title: '', description: '', priority: 'medium' },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm">
      <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Title" {...register('title')} />
      {errors.title && <span className="text-sm text-red-600">Title is required</span>}
      <textarea className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" placeholder="Description" rows={3} {...register('description')} />
      <select className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-md px-3 py-2 text-sm" {...register('priority')}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button className="self-start h-9 px-4 bg-gray-900 text-white rounded-md" type="submit">{submitLabel}</button>
    </form>
  );
}

