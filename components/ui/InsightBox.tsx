interface InsightBoxProps {
  children: React.ReactNode;
  variant?: 'default' | 'warning' | 'gold';
  icon?: string;
  title?: string;
}

export default function InsightBox({ children, variant = 'default', icon, title }: InsightBoxProps) {
  return (
    <div className={`insight-box ${variant !== 'default' ? variant : ''}`} style={{ marginBottom: '1rem' }}>
      {(icon || title) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.5rem' }}>
          {icon && <span style={{ fontSize: '1.1rem' }}>{icon}</span>}
          {title && (
            <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{title}</span>
          )}
        </div>
      )}
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7 }}>
        {children}
      </div>
    </div>
  );
}
