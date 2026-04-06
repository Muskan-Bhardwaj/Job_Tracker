import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';

const colors = ['#5c7cfa', '#10b981', '#f59e0b', '#f97316'];

function AnalyticsChart({ data }) {
  const barData = data || [
    { name: 'Applied', value: 12 },
    { name: 'Interview', value: 6 },
    { name: 'Offer', value: 3 },
    { name: 'Other', value: 2 },
  ];

  return (
    <div style={{ width: '100%', minHeight: '320px' }}>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={barData} margin={{ top: 20, right: 24, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
          <XAxis dataKey="name" stroke="#9aa5c8" tickLine={false} axisLine={false} />
          <YAxis stroke="#9aa5c8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', color: '#fff' }} />
          <Legend verticalAlign="top" height={36} iconType="circle" />
          <Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#5c7cfa">
            {barData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;
