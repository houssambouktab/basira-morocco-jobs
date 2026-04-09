'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--navy-900)',
      borderTop: '1px solid var(--glass-border)',
      padding: '3rem 0 1.5rem',
      marginTop: '4rem',
    }}>
      <div className="section-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'linear-gradient(135deg, var(--teal-500), var(--teal-400))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.1rem',
                fontWeight: 800,
                color: '#060d20',
              }}>ب</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>بُصيرة</div>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.8 }}>
              منصة ذكاء سوق العمل المغربي. بيانات دقيقة وتحليلات عميقة لمساعدتك في اتخاذ قراراتك المهنية.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem' }}>أقسام المنصة</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { href: '/jobs', label: 'الوظائف الأكثر طلبًا' },
                { href: '/salaries', label: 'تحليل الرواتب' },
                { href: '/skills', label: 'المهارات المطلوبة' },
                { href: '/market', label: 'تحليل السوق' },
                { href: '/forecast', label: 'التوقعات المستقبلية' },
                { href: '/recommendations', label: 'التوصيات والنصائح' },
              ].map(item => (
                <Link key={item.href} href={item.href} style={{
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  fontSize: '0.85rem',
                  transition: 'color 0.2s',
                }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--teal-400)')}
                   onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div>
            <h4 style={{ color: 'var(--text-primary)', fontWeight: 600, marginBottom: '1rem', fontSize: '0.9rem' }}>المنصة بالأرقام</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                { label: 'وظيفة محللة', value: '+20' },
                { label: 'مدينة مغربية', value: '8' },
                { label: 'مهارة تقنية', value: '+25' },
                { label: 'قطاع مهني', value: '8' },
              ].map(stat => (
                <div key={stat.label} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--teal-400)', fontWeight: 700, fontSize: '0.95rem' }}>{stat.value}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
            © 2025 بُصيرة — البيانات لأغراض تعليمية وتحليلية. مبنية على بيانات عامة من سوق العمل المغربي.
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="badge badge-teal" style={{ fontSize: '0.7rem' }}>عربي RTL</span>
            <span className="badge badge-gray" style={{ fontSize: '0.7rem' }}>المغرب 🇲🇦</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
