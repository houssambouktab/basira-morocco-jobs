'use client';

import { useState } from 'react';
import { technicalSkills, softSkills, skillSalaryCorrelation } from '@/data/skills';
import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';
import BarChartComponent from '@/components/charts/BarChartComponent';

export default function SkillsPage() {
  const [tab, setTab] = useState<'tech' | 'soft' | 'salary'>('tech');

  const techChartData = [...technicalSkills]
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 15)
    .map(s => ({ name: s.name, value: s.frequency }));

  const softChartData = [...softSkills]
    .sort((a, b) => b.frequency - a.frequency)
    .slice(0, 10)
    .map(s => ({ name: s.nameAr, value: s.frequency }));

  const salaryData = skillSalaryCorrelation.map(s => ({
    name: s.skill,
    value: s.avgSalary,
    color: s.category === 'ai' ? '#8b5cf6' : s.category === 'cloud' ? '#00d4aa' : s.category === 'security' ? '#fb7185' : '#f5a623',
  }));

  const trendColor = (trend: string) => {
    if (trend === 'صاعد') return 'badge-teal';
    if (trend === 'متراجع') return 'badge-rose';
    return 'badge-gray';
  };

  const importanceColor = (imp: string) => {
    if (imp === 'عالية') return '#00d4aa';
    if (imp === 'متوسطة') return '#f5a623';
    return '#6b7280';
  };

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="المهارات الأكثر طلبًا في السوق المغربي"
            subtitle="تحليل تكرار المهارات التقنية والناعمة في إعلانات التوظيف — مع تأثير كل مهارة على مستوى الراتب"
            badge="🎯 المهارات 2025"
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'مهارة تقنية محللة', value: technicalSkills.length, color: 'var(--teal-400)' },
              { label: 'مهارة ناعمة', value: softSkills.length, color: '#a78bfa' },
              { label: 'أعلى تأثير على الراتب', value: `${Math.max(...technicalSkills.map(s=>s.salaryImpact))}%`, color: 'var(--gold-400)' },
              { label: 'المهارة الأكثر طلبًا', value: [...technicalSkills].sort((a,b)=>b.frequency-a.frequency)[0].name, color: 'var(--rose-400)' },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px' }}>{s.label}</div>
                <div style={{ fontWeight: 700, color: s.color, fontSize: '1rem' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
          {[
            { id: 'tech', label: '⚙️ المهارات التقنية' },
            { id: 'soft', label: '🤝 المهارات الناعمة' },
            { id: 'salary', label: '💰 تأثير المهارات على الراتب' },
          ].map(t => (
            <button
              key={t.id}
              className={`filter-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id as typeof tab)}
              style={{ fontSize: '0.88rem', padding: '10px 18px' }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab: Technical Skills */}
        {tab === 'tech' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>📊 تكرار المهارات التقنية في إعلانات التوظيف</h3>
              <BarChartComponent
                data={techChartData}
                horizontal={true}
                height={520}
                showValues={true}
                valueLabel="إعلان"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>🏆 أعلى المهارات تأثيرًا على الراتب</h3>
                {[...technicalSkills].sort((a,b)=>b.salaryImpact-a.salaryImpact).slice(0,8).map((skill, i) => (
                  <div key={skill.name} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', width: '20px', textAlign: 'center' }}>{i+1}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>{skill.name}</span>
                        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal-400)' }}>+{skill.salaryImpact}%</span>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${skill.salaryImpact * 1.5}%`, background: `linear-gradient(90deg, var(--teal-500), var(--teal-400))` }} />
                      </div>
                    </div>
                    <span className={`badge ${trendColor(skill.trend)}`} style={{ fontSize: '0.65rem' }}>{skill.trend}</span>
                  </div>
                ))}
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>🔥 مهارات في صعود</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {technicalSkills.filter(s => s.trend === 'صاعد').map(s => (
                    <span key={s.name} className="badge badge-teal" style={{ fontSize: '0.75rem' }}>
                      {s.name}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '6px' }}>مهارات في تراجع:</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {technicalSkills.filter(s => s.trend === 'متراجع').map(s => (
                      <span key={s.name} className="badge badge-rose" style={{ fontSize: '0.75rem' }}>
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab: Soft Skills */}
        {tab === 'soft' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>📊 أكثر المهارات الناعمة طلبًا</h3>
              <BarChartComponent
                data={softChartData}
                horizontal={true}
                height={380}
                showValues={false}
                valueLabel="إعلان"
              />
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem' }}>تفاصيل المهارات الناعمة</h3>
              {[...softSkills].sort((a,b)=>b.frequency-a.frequency).map(skill => (
                <div key={skill.name} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '10px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{skill.nameAr}</div>
                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px', alignItems: 'center' }}>
                      <div className="progress-bar" style={{ width: '80px' }}>
                        <div className="progress-fill" style={{ width: `${(skill.frequency / 8000) * 100}%`, background: 'rgba(0,212,170,0.6)' }} />
                      </div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{skill.frequency.toLocaleString('ar-MA')}</span>
                    </div>
                  </div>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    color: importanceColor(skill.importance),
                    background: `${importanceColor(skill.importance)}15`,
                    padding: '3px 10px',
                    borderRadius: '999px',
                    whiteSpace: 'nowrap',
                  }}>
                    {skill.importance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab: Salary correlation */}
        {tab === 'salary' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '1.75rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem' }}>💰 متوسط الراتب حسب المهارة الرئيسية</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '1.5rem' }}>
                متوسط راتب المهنيين الذين يمتلكون هذه المهارة في السوق المغربي
              </p>
              <BarChartComponent
                data={salaryData}
                horizontal={true}
                height={480}
                showValues={true}
                valueLabel="د.م"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>💡 رؤى الارتباط</h3>
                <InsightBox icon="🤖" title="الذكاء الاصطناعي = الأعلى راتبًا">
                  LLMs وGenAI تقود المهارات الأعلى راتبًا بمتوسط 32,000 درهم — ارتفاع الطلب مقابل شح العرض.
                </InsightBox>
                <InsightBox variant="gold" icon="☁️" title="السحابة ضرورة">
                  AWS وAzure يرفعان الراتب 38-40% مقارنة بنظير بلا مهارات سحابية. استثمارٌ يؤتي ثماره سريعًا.
                </InsightBox>
                <InsightBox variant="warning" icon="📉" title="Excel وحده لم يعد كافيًا">
                  Excel وحده يضعك في أدنى نطاق الراتب. لا بد من الجمع مع Python أو Power BI.
                </InsightBox>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>🎯 أفضل تركيبة مهارات</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { combo: 'Python + ML + Cloud', salary: '28,000 - 45,000 د.م', color: '#8b5cf6' },
                    { combo: 'React + Node.js + Docker', salary: '16,000 - 28,000 د.م', color: '#00d4aa' },
                    { combo: 'SQL + Power BI + Python', salary: '14,000 - 25,000 د.م', color: '#f5a623' },
                    { combo: 'Cybersecurity + Python + Linux', salary: '20,000 - 38,000 د.م', color: '#fb7185' },
                  ].map(combo => (
                    <div key={combo.combo} style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '10px',
                      padding: '10px 12px',
                      border: '1px solid rgba(255,255,255,0.06)',
                    }}>
                      <div style={{ fontWeight: 600, fontSize: '0.85rem', color: combo.color, marginBottom: '4px' }}>{combo.combo}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{combo.salary}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
