'use client';

import { useState, useMemo } from 'react';
import { jobs } from '@/data/jobs';
import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';
import BarChartComponent from '@/components/charts/BarChartComponent';

export default function SalariesPage() {
  const [selectedLevel, setSelectedLevel] = useState<'all' | 'junior' | 'mid' | 'senior'>('all');
  const [sortBy, setSortBy] = useState<'avg' | 'max' | 'growth'>('avg');

  const sortedJobs = useMemo(() => {
    return [...jobs].sort((a, b) => {
      if (sortBy === 'avg') return b.salaryAvg - a.salaryAvg;
      if (sortBy === 'max') return b.salaryMax - a.salaryMax;
      return b.growthRate - a.growthRate;
    });
  }, [sortBy]);

  const highestPaying = [...jobs].sort((a, b) => b.salaryAvg - a.salaryAvg).slice(0, 5);

  const compareData = sortedJobs.slice(0, 8).map(j => ({
    name: j.titleAr.length > 18 ? j.titleAr.slice(0, 18) + '…' : j.titleAr,
    value: selectedLevel === 'junior' ? j.salaryJunior
         : selectedLevel === 'senior' ? j.salarySenior
         : selectedLevel === 'mid' ? j.salaryMid
         : j.salaryAvg,
  }));

  const formatMAD = (val: number) => `${val.toLocaleString('ar-MA')} د.م`;

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="تحليل الرواتب في سوق العمل المغربي"
            subtitle="مقارنة شاملة للرواتب الشهرية حسب الوظيفة ومستوى الخبرة — بالدرهم المغربي"
            badge="💰 الرواتب 2025"
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'أدنى راتب مُرصَد', value: formatMAD(Math.min(...jobs.map(j=>j.salaryMin))), color: 'var(--rose-400)' },
              { label: 'عام المتوسط العام', value: formatMAD(Math.round(jobs.reduce((a,j)=>a+j.salaryAvg,0)/jobs.length)), color: 'var(--teal-400)' },
              { label: 'أعلى راتب ممكن', value: formatMAD(Math.max(...jobs.map(j=>j.salaryMax))), color: 'var(--gold-400)' },
              { label: 'أعلى وظيفة راتبًا', value: [...jobs].sort((a,b)=>b.salaryAvg-a.salaryAvg)[0].titleAr, color: '#a78bfa' },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '6px' }}>{s.label}</div>
                <div style={{ fontWeight: 700, color: s.color, fontSize: '1rem' }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison chart */}
        <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>📊 مقارنة الرواتب الشهرية (درهم مغربي)</h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button className={`filter-btn ${sortBy === 'avg' ? 'active' : ''}`} onClick={() => setSortBy('avg')}>ترتيب حسب المتوسط</button>
              <button className={`filter-btn ${sortBy === 'max' ? 'active' : ''}`} onClick={() => setSortBy('max')}>ترتيب حسب الأقصى</button>
              <div style={{ marginRight: '8px', display: 'flex', gap: '6px' }}>
                {[['all', 'متوسط'], ['junior', 'مبتدئ'], ['mid', 'متوسط'], ['senior', 'متقدم']].map(([val, lbl]) => (
                  <button
                    key={val}
                    className={`filter-btn ${selectedLevel === val ? 'active' : ''}`}
                    onClick={() => setSelectedLevel(val as typeof selectedLevel)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <BarChartComponent
            data={compareData}
            horizontal={true}
            height={380}
            showValues={true}
            valueLabel="د.م"
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '1.5rem', alignItems: 'start' }}>
          {/* Full salary table */}
          <div className="glass-card" style={{ overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>جدول الرواتب التفصيلي</h3>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>الوظيفة</th>
                    <th>مبتدئ</th>
                    <th>متوسط</th>
                    <th>متقدم</th>
                    <th>الفجوة</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedJobs.map(job => {
                    const gap = Math.round(((job.salarySenior - job.salaryJunior) / job.salaryJunior) * 100);
                    return (
                      <tr key={job.id}>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.88rem' }}>{job.titleAr}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{job.categoryAr}</div>
                        </td>
                        <td style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{formatMAD(job.salaryJunior)}</td>
                        <td style={{ color: 'var(--gold-400)', fontWeight: 600, fontSize: '0.88rem' }}>{formatMAD(job.salaryMid)}</td>
                        <td style={{ color: 'var(--teal-400)', fontWeight: 700, fontSize: '0.88rem' }}>{formatMAD(job.salarySenior)}</td>
                        <td>
                          <span style={{ color: '#a78bfa', fontWeight: 700, fontSize: '0.9rem' }}>+{gap}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Top 5 */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>🏆 أعلى 5 وظائف راتبًا</h3>
              {highestPaying.map((job, i) => (
                <div key={job.id} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '12px',
                  paddingBottom: '12px',
                  borderBottom: i < 4 ? '1px solid var(--glass-border)' : 'none',
                }}>
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: 8,
                    background: i === 0 ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: i === 0 ? 'var(--gold-400)' : 'var(--text-muted)',
                    flexShrink: 0,
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.85rem', color: 'var(--text-primary)' }}>{job.titleAr}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{job.categoryAr}</div>
                  </div>
                  <div style={{ color: 'var(--gold-400)', fontWeight: 700, fontSize: '0.85rem', textAlign: 'left', flexShrink: 0 }}>
                    {formatMAD(job.salaryAvg)}
                  </div>
                </div>
              ))}
            </div>

            {/* Salary insights */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>💡 رؤى الرواتب</h3>
              <InsightBox icon="💡" title="الفجوة المثيرة للاهتمام">
                فجوة الراتب بين المبتدئ والمتقدم في AI تبلغ +350% — كل سنة خبرة لها ثمن كبير.
              </InsightBox>
              <InsightBox variant="gold" icon="🎯" title="أسرع طريق لراتب قوي">
                الجمع بين Python + Cloud + AI يضعك في نطاق 25,000+ درهم خلال 3 سنوات.
              </InsightBox>
              <InsightBox variant="warning" icon="⚠️" title="انتبه">
                محدودية ارتفاع الراتب في خدمة العملاء والمحاسبة التقليدية — سقف الراتب منخفض.
              </InsightBox>
            </div>

            {/* Range visual */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>📏 نطاقات الرواتب العامة</h3>
              {[
                { label: 'مبتدئ (0-2 سنة)', range: '4,000 - 10,000 د.م', color: 'var(--text-secondary)' },
                { label: 'متوسط (3-5 سنوات)', range: '10,000 - 22,000 د.م', color: 'var(--gold-400)' },
                { label: 'متقدم (6+ سنوات)', range: '22,000 - 55,000 د.م', color: 'var(--teal-400)' },
                { label: 'تقني متخصص (AI/Cloud)', range: '30,000 - 65,000 د.م', color: '#a78bfa' },
              ].map((range, i) => (
                <div key={i} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{range.label}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: range.color }}>{range.range}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${25 + i * 22}%`, background: range.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
