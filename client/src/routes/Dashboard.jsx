import React from 'react';
import { useTaskStats } from '../api/tasks.js';
import Card, { CardContent, CardHeader, CardTitle } from '../components/Card.jsx';

export default function Dashboard() {
  const { data } = useTaskStats();
  const stats = data || { byStatus: [], total: 0 };
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader><CardTitle>Total Tasks</CardTitle></CardHeader>
          <CardContent><div className="text-3xl font-semibold">{stats.total}</div></CardContent>
        </Card>
        {stats.byStatus.map(s => (
          <Card key={s._id}>
            <CardHeader><CardTitle className="capitalize">{s._id.replace('_', ' ')}</CardTitle></CardHeader>
            <CardContent><div className="text-3xl font-semibold">{s.count}</div></CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

