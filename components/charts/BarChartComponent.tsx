'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from 'recharts';

interface BarData {
  name: string;
  value: number;
  color?: string;
}

interface Props {
  data: BarData[];
  height?: number;
  valueLabel?: string;
  showValues?: boolean;
  horizontal?: boolean;
  gradient?: boolean;
}

const COLORS = ['#00d4aa', '#2ee8c0', '#6ff2d6', '#00b896', '#008c72', '#f5a623', '#f7bc5a', '#fb7185'];

const CustomTooltip = ({ active, payload, label, valueLabel }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(6,13,32,0.95)',
        border: '1px solid rgba(0,212,170,0.2)',
        borderRadius: '10px',
        padding: '10px 14px',
        fontSize: '0.85rem',
        direction: 'rtl',
        fontFamily: 'Noto Kufi Arabic, sans-serif',
      }}>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>{label}</div>
        <div style={{ color: 'var(--teal-400)', fontWeight: 700 }}>
          {payload[0].value.toLocaleString('ar-MA')} {valueLabel || ''}
        </div>
      </div>
    );
  }
  return null;
};

export default function BarChartComponent({ data, height = 300, valueLabel, showValues, horizontal }: Props) {
  if (horizontal) {
    return (
      <ResponsiveContainer width="100%" height={Math.max(height, data.length * 42)}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 5, right: showValues ? 60 : 20, left: 10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
          <XAxis
            type="number"
            tick={{ fill: 'rgba(240,244,255,0.5)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => v.toLocaleString('ar-MA')}
          />
          <YAxis
            type="category"
            dataKey="name"
            tick={{ fill: 'rgba(240,244,255,0.7)', fontSize: 12, fontFamily: 'Noto Kufi Arabic' }}
            tickLine={false}
            axisLine={false}
            width={140}
          />
          <Tooltip content={<CustomTooltip valueLabel={valueLabel} />} />
          <Bar dataKey="value" radius={[0, 6, 6, 0]} maxBarSize={28}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
            ))}
            {showValues && (
              <LabelList
                dataKey="value"
                position="right"
                formatter={(v: unknown) => Number(v).toLocaleString('ar-MA')}
                style={{ fill: 'rgba(240,244,255,0.6)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
              />
            )}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fill: 'rgba(240,244,255,0.6)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fill: 'rgba(240,244,255,0.5)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => v.toLocaleString('ar-MA')}
        />
        <Tooltip content={<CustomTooltip valueLabel={valueLabel} />} />
        <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
