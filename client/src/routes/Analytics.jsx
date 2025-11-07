import React from 'react';
import { useTaskStats } from '../api/tasks.js';
import Card, { CardContent, CardHeader, CardTitle } from '../components/Card.jsx';

export default function Analytics() {
  const { data } = useTaskStats();
  const stats = data || { byStatus: [], total: 0 };
  const completion = (() => {
    const done = stats.byStatus.find(s => s._id === 'done')?.count || 0;
    return stats.total ? Math.round((done / stats.total) * 100) : 0;
  })();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Analytics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>Completion Rate</CardTitle></CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{completion}%</div>
            <div className="mt-2 h-2 bg-gray-200 dark:bg-gray-700 rounded">
              <div className="h-2 bg-green-500 rounded" style={{ width: `${completion}%` }} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

