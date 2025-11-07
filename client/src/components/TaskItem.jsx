import React, { memo } from 'react';

function TaskItem({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm flex items-start justify-between">
      <div>
        <div className="font-medium text-gray-900 dark:text-gray-100">{task.title}</div>
        {task.description ? <div className="text-sm text-gray-600 dark:text-gray-300">{task.description}</div> : null}
        <div className="text-xs mt-2 text-gray-500 dark:text-gray-400">Status: {task.status} · Priority: {task.priority}</div>
      </div>
      <div className="flex gap-2">
        <button className="h-8 px-3 text-sm border rounded-md" onClick={() => onEdit(task)}>Edit</button>
        <button className="h-8 px-3 text-sm border rounded-md" onClick={() => onDelete(task._id)}>Delete</button>
      </div>
    </div>
  );
}

export default memo(TaskItem);

