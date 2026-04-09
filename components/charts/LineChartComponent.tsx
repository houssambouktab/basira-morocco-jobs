'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface LineData {
  [key: string]: string | number;
}

interface LineConfig {
  key: string;
  label: string;
  color: string;
}

interface Props {
  data: LineData[];
  lines: LineConfig[];
  height?: number;
  xKey?: string;
  valueLabel?: string;
}

const CustomTooltip = ({ active, payload, label, valueLabel }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'rgba(6,13,32,0.97)',
        border: '1px solid rgba(0,212,170,0.2)',
        borderRadius: '10px',
        padding: '12px 16px',
        fontSize: '0.85rem',
        direction: 'rtl',
        fontFamily: 'Noto Kufi Arabic, sans-serif',
        minWidth: '160px',
      }}>
        <div style={{ color: 'var(--text-secondary)', marginBottom: '8px', fontWeight: 600 }}>{label}</div>
        {payload.map((p: any) => (
          <div key={p.dataKey} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{p.name}:</span>
            <span style={{ color: p.color, fontWeight: 600 }}>
              {p.value.toLocaleString('ar-MA')} {valueLabel || ''}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const CustomLegend = ({ payload }: any) => (
  <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '8px' }}>
    {payload?.map((entry: any) => (
      <div key={entry.value} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
        <span style={{ width: 24, height: 3, borderRadius: 2, background: entry.color, display: 'block' }} />
        {entry.value}
      </div>
    ))}
  </div>
);

export default function LineChartComponent({ data, lines, height = 320, xKey = 'year', valueLabel }: Props) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis
          dataKey={xKey}
          tick={{ fill: 'rgba(240,244,255,0.6)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fill: 'rgba(240,244,255,0.5)', fontSize: 11, fontFamily: 'Noto Kufi Arabic' }}
          tickLine={false}
          axisLine={false}
          tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}ك` : v}
        />
        <Tooltip content={<CustomTooltip valueLabel={valueLabel} />} />
        <Legend content={<CustomLegend />} />
        {lines.map((line) => (
          <Line
            key={line.key}
            type="monotone"
            dataKey={line.key}
            name={line.label}
            stroke={line.color}
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
