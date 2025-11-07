import React from 'react';
import { useTheme } from '../context/ThemeContext.jsx';
import Card, { CardContent, CardHeader, CardTitle } from '../components/Card.jsx';

export default function Settings() {
  const { theme, toggle } = useTheme();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
      <Card>
        <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div>Theme: <span className="capitalize">{theme}</span></div>
            <button onClick={toggle} className="h-9 px-4 bg-gray-900 text-white rounded-md">Toggle Theme</button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

