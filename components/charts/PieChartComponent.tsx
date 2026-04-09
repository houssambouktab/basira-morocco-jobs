'use client';

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface PieData {
  name: string;
  value: number;
  color?: string;
}

interface Props {
  data: PieData[];
  height?: number;
  donut?: boolean;
  valueLabel?: string;
}

const PALETTE = ['#00d4aa', '#f5a623', '#8b5cf6', '#fb7185', '#3b82f6', '#10b981', '#f59e0b', '#6366f1'];

const CustomTooltip = ({ active, payload, valueLabel }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(6,13,32,0.97)',
        border: '1px solid rgba(0,212,170,0.2)',
        borderRadius: '10px',
        padding: '10px 14px',
        fontSize: '0.85rem',
        direction: 'rtl',
        fontFamily: 'Noto Kufi Arabic, sans-serif',
      }}>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>{payload[0].name}</div>
        <div style={{ color: payload[0].payload.color || PALETTE[0], fontWeight: 700 }}>
          {payload[0].value}{valueLabel || '%'}
        </div>
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }: any) => (
  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px 20px', marginTop: '12px' }}>
    {payload?.map((entry: any, i: number) => (
      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: entry.color, flexShrink: 0 }} />
        {entry.value}
      </div>
    ))}
  </div>
);

export default function PieChartComponent({ data, height = 300, donut, valueLabel }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Tooltip content={<CustomTooltip valueLabel={valueLabel} />} />
        <Legend content={<CustomLegend />} />
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius={donut ? '55%' : 0}
          outerRadius="70%"
          paddingAngle={donut ? 3 : 1}
          dataKey="value"
          strokeWidth={0}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || PALETTE[index % PALETTE.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}
