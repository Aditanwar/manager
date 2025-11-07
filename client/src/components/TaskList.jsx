import React, { useMemo, useState } from 'react';
import TaskItem from './TaskItem.jsx';
import TaskForm from './TaskForm.jsx';
import { useCreateTask, useDeleteTask, useTasks, useUpdateTask } from '../api/tasks.js';

export default function TaskList() {
  const [filters, setFilters] = useState({ status: '', priority: '', q: '' });
  const { data, isLoading } = useTasks(filters);
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const items = data?.items || [];

  const handleCreate = async (values) => {
    await createTask.mutateAsync(values);
  };
  const handleEdit = async (task) => {
    const newTitle = window.prompt('Edit title', task.title);
    if (newTitle && newTitle !== task.title) {
      await updateTask.mutateAsync({ id: task._id, updates: { title: newTitle } });
    }
  };
  const handleDelete = async (id) => {
    if (window.confirm('Delete task?')) await deleteTask.mutateAsync(id);
  };

  const header = useMemo(() => (
    <div className="flex items-center justify-between mb-3">
      <div className="text-lg font-semibold">Tasks</div>
      <div className="flex gap-2">
        <select className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 rounded-md text-sm" value={filters.status} onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))}>
          <option value="">All Status</option>
          <option value="todo">Todo</option>
          <option value="in_progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <select className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 rounded-md text-sm" value={filters.priority} onChange={(e) => setFilters(f => ({ ...f, priority: e.target.value }))}>
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <input className="border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 rounded-md text-sm" placeholder="Search" value={filters.q} onChange={(e) => setFilters(f => ({ ...f, q: e.target.value }))} />
      </div>
    </div>
  ), [filters]);

  return (
    <div className="flex flex-col gap-4">
      {header}
      <TaskForm onSubmit={handleCreate} submitLabel="Add Task" />
      {isLoading ? (
        <div className="text-sm text-gray-500">Loading...</div>
      ) : (
        <div className="grid gap-3">
          {items.map(t => (
            <TaskItem key={t._id} task={t} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}

