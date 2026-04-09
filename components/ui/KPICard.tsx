'use client';

import { useEffect, useState } from 'react';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  color?: 'teal' | 'gold' | 'rose' | 'purple';
  icon?: string;
  trend?: string;
  trendUp?: boolean;
}

export default function KPICard({ title, value, subtitle, color = 'teal', icon, trend, trendUp }: KPICardProps) {
  const [displayed, setDisplayed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDisplayed(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const colors = {
    teal: 'var(--teal-400)',
    gold: 'var(--gold-400)',
    rose: 'var(--rose-400)',
    purple: '#a78bfa',
  };

  const bgColors = {
    teal: 'rgba(0, 212, 170, 0.08)',
    gold: 'rgba(245, 166, 35, 0.08)',
    rose: 'rgba(244, 63, 94, 0.08)',
    purple: 'rgba(139, 92, 246, 0.08)',
  };

  return (
    <div
      className={`kpi-card ${color}`}
      style={{
        opacity: displayed ? 1 : 0,
        transform: displayed ? 'translateY(0)' : 'translateY(10px)',
        transition: 'all 0.4s ease',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '0.4rem' }}>{title}</div>
          <div style={{
            fontSize: '2rem',
            fontWeight: 800,
            color: colors[color],
            lineHeight: 1.1,
          }}>
            {value}
          </div>
          {subtitle && (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.3rem' }}>{subtitle}</div>
          )}
        </div>
        {icon && (
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: bgColors[color],
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.3rem',
            flexShrink: 0,
          }}>
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.8rem',
          color: trendUp ? 'var(--teal-400)' : 'var(--rose-400)',
        }}>
          <span>{trendUp ? '↑' : '↓'}</span>
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}
