'use client';

import { jobForecasts, marketYearlyData, forecastNarrative } from '@/data/forecasts';
import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';
import LineChartComponent from '@/components/charts/LineChartComponent';
import BarChartComponent from '@/components/charts/BarChartComponent';

export default function ForecastPage() {
  const lineData = marketYearlyData.map(d => ({
    year: d.year.toString(),
    'الذكاء الاصطناعي': d.aiJobs,
    'التقنية العامة': d.techJobs,
    'الأمن السيبراني': d.securityJobs,
    'السحابة': d.cloudJobs,
    'التقليدية': d.traditionalJobs,
  }));

  const lineConfig = [
    { key: 'الذكاء الاصطناعي', label: 'الذكاء الاصطناعي', color: '#8b5cf6' },
    { key: 'التقنية العامة', label: 'التقنية العامة', color: '#00d4aa' },
    { key: 'الأمن السيبراني', label: 'الأمن السيبراني', color: '#fb7185' },
    { key: 'السحابة', label: 'السحابة', color: '#f5a623' },
    { key: 'التقليدية', label: 'الوظائف التقليدية', color: '#6b7280' },
  ];

  const risingJobs = jobForecasts.filter(j => j.trend === 'صاعد').sort((a,b) => b.forecast5y - a.forecast5y);
  const decliningJobs = jobForecasts.filter(j => j.trend === 'متراجع').sort((a,b) => a.forecast10y - b.forecast10y);

  const forecast5yChart = jobForecasts.map(j => ({
    name: j.titleAr.length > 22 ? j.titleAr.slice(0, 22) + '…' : j.titleAr,
    value: j.forecast5y,
    color: j.trend === 'صاعد' ? '#00d4aa' : j.trend === 'متراجع' ? '#fb7185' : '#f5a623',
  }));

  const forecast10yChart = jobForecasts.map(j => ({
    name: j.titleAr.length > 22 ? j.titleAr.slice(0, 22) + '…' : j.titleAr,
    value: j.forecast10y,
    color: j.trend === 'صاعد' ? '#8b5cf6' : j.trend === 'متراجع' ? '#fb7185' : '#f5a623',
  }));

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="التوقعات المستقبلية لسوق العمل المغربي"
            subtitle="رؤى مستقبلية معمّقة للسنوات 5 و10 و30 القادمة — تأثير الذكاء الاصطناعي، الوظائف الصاعدة والمتراجعة"
            badge="🔮 التوقعات المستقبلية"
          />

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'نمو وظائف AI خلال 5 سنوات', value: '+1,300%', color: '#8b5cf6', icon: '🤖' },
              { label: 'نمو الأمن السيبراني (5 سنوات)', value: '+465%', color: 'var(--rose-400)', icon: '🛡️' },
              { label: 'تراجع خدمة العملاء التقليدية', value: '-60%', color: 'var(--text-muted)', icon: '📉' },
              { label: 'نمو الطاقات المتجددة (10 سنوات)', value: '+220%', color: 'var(--gold-400)', icon: '⚡' },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{s.icon}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{s.label}</span>
                </div>
                <div style={{ fontWeight: 800, fontSize: '1.6rem', color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Market timeline chart */}
        <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
          <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>📈 تطور حجم الوظائف 2020-2030</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            توقعات نمو الوظائف المختلفة في المغرب — من واقع البيانات واتجاهات السوق العالمية
          </p>
          <LineChartComponent
            data={lineData}
            lines={lineConfig}
            xKey="year"
            height={360}
            valueLabel="وظيفة"
          />
        </div>

        {/* 5-year & 10-year forecasts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>📊 مؤشرات الطلب خلال 5 سنوات</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>درجة الطلب المتوقعة (0-100)</p>
            </div>
            <BarChartComponent
              data={forecast5yChart}
              horizontal={true}
              height={380}
              showValues={true}
            />
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>📊 مؤشرات الطلب خلال 10 سنوات</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>درجة الطلب المتوقعة (0-100)</p>
            </div>
            <BarChartComponent
              data={forecast10yChart}
              horizontal={true}
              height={380}
              showValues={true}
            />
          </div>
        </div>

        {/* Rising vs declining */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Rising */}
          <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(0,212,170,0.15)' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📈</span> وظائف الغد الصاعدة
            </h3>
            {risingJobs.map(job => (
              <div key={job.titleAr} style={{
                marginBottom: '14px',
                paddingBottom: '14px',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{job.titleAr}</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--teal-400)', fontWeight: 600 }}>5س: {job.forecast5y}%</span>
                    <span style={{ fontSize: '0.72rem', color: '#a78bfa', fontWeight: 600 }}>10س: {job.forecast10y}%</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{job.reason}</div>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                  <span className={`badge ${job.automationRisk === 'منخفض' ? 'badge-teal' : job.automationRisk === 'مرتفع' ? 'badge-rose' : 'badge-gold'}`} style={{ fontSize: '0.65rem' }}>
                    أتمتة: {job.automationRisk}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Declining */}
          <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(244,63,94,0.12)' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>📉</span> وظائف في طريق التراجع
            </h3>
            {decliningJobs.map(job => (
              <div key={job.titleAr} style={{
                marginBottom: '14px',
                paddingBottom: '14px',
                borderBottom: '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{job.titleAr}</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <span style={{ fontSize: '0.72rem', color: 'var(--rose-400)', fontWeight: 600 }}>5س: {job.forecast5y}%</span>
                    <span style={{ fontSize: '0.72rem', color: '#6b7280', fontWeight: 600 }}>10س: {job.forecast10y}%</span>
                  </div>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{job.reason}</div>
                <span className="badge badge-rose" style={{ fontSize: '0.65rem', marginTop: '6px', display: 'inline-block' }}>
                  خطر أتمتة: {job.automationRisk}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative forecasts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {[forecastNarrative.fiveYear, forecastNarrative.tenYear, forecastNarrative.thirtyYear].map((narrative, i) => (
            <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <span className={`badge ${i === 0 ? 'badge-teal' : i === 1 ? 'badge-gold' : 'badge-purple'}`} style={{ marginBottom: '8px', display: 'inline-block' }}>
                  {i === 0 ? '🔭 5 سنوات' : i === 1 ? '🌏 10 سنوات' : '🚀 30 سنة'}
                </span>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem' }}>{narrative.titleAr}</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {narrative.keyPoints.map((point, j) => (
                  <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <span style={{ color: i === 0 ? 'var(--teal-400)' : i === 1 ? 'var(--gold-400)' : '#a78bfa', flexShrink: 0, marginTop: '2px', fontSize: '0.8rem' }}>◆</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* AI impact section */}
        <div style={{ marginTop: '2rem' }}>
          <div className="glass-card" style={{
            padding: '2rem',
            background: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(0,212,170,0.04))',
            border: '1px solid rgba(139,92,246,0.15)',
          }}>
            <h3 style={{ fontWeight: 800, fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span>🤖</span> تأثير الذكاء الاصطناعي على سوق العمل المغربي
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
              <InsightBox icon="⚡" title="ما سيُسرَّع بالذكاء الاصطناعي">
                البرمجة الروتينية، إدخال البيانات، ترجمة الوثائق، المحاسبة الأساسية، وخدمة العملاء البسيطة. المغرب ليس استثناء — هذه الموجة ستصل قريباً.
              </InsightBox>
              <InsightBox variant="gold" icon="🛡️" title="ما سيظل بشرياً">
                القيادة الاستراتيجية، الإبداع، بناء العلاقات، تصميم الأنظمة المعقدة، العمل الميداني، وأخلاقيات الذكاء الاصطناعي نفسه. البشر يبقون في الحلقة العليا.
              </InsightBox>
              <InsightBox icon="🚀" title="فرص الذكاء الاصطناعي">
                الذكاء الاصطناعي سيوجد وظائف جديدة: مهندسو LLM، مدراء البيانات، محللو أخلاقيات الخوارزميات، ومتخصصو التحول الرقمي — وهذه بحاجة لكفاءات مغربية!
              </InsightBox>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
