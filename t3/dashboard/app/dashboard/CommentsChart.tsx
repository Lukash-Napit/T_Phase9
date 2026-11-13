'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function CommentsChart({ data }: { data: { title: string; comments: number }[] }) {
  return (
    <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
      <h3>Comments by Post</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="title" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="comments" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}