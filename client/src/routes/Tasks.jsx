import React from 'react';
import TaskList from '../components/TaskList.jsx';

export default function Tasks() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Tasks</h1>
      <TaskList />
    </div>
  );
}


