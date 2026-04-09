interface SectionTitleProps {
  title: string;
  subtitle?: string;
  badge?: string;
  centered?: boolean;
}

export default function SectionTitle({ title, subtitle, badge, centered }: SectionTitleProps) {
  return (
    <div style={{ marginBottom: '2rem', textAlign: centered ? 'center' : 'right' }}>
      {badge && (
        <span className="badge badge-teal" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
          {badge}
        </span>
      )}
      <h2 style={{
        fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
        fontWeight: 800,
        color: 'var(--text-primary)',
        lineHeight: 1.3,
        marginBottom: '0.5rem',
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '1rem',
          maxWidth: centered ? '600px' : 'none',
          margin: centered ? '0 auto' : '0',
          lineHeight: 1.7,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
