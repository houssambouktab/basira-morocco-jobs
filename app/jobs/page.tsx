'use client';

import { useState, useMemo } from 'react';
import { jobs, categories, cities } from '@/data/jobs';
import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';
import BarChartComponent from '@/components/charts/BarChartComponent';

export default function JobsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCity, setSelectedCity] = useState('الكل');
  const [selectedTrend, setSelectedTrend] = useState('all');
  const [sortBy, setSortBy] = useState<'demand' | 'salary' | 'growth'>('demand');

  const filtered = useMemo(() => {
    return jobs
      .filter(j => selectedCategory === 'all' || j.category === selectedCategory)
      .filter(j => selectedCity === 'الكل' || j.cities.includes(selectedCity))
      .filter(j => selectedTrend === 'all' || j.trend === selectedTrend)
      .sort((a, b) => {
        if (sortBy === 'demand') return b.demandScore - a.demandScore;
        if (sortBy === 'salary') return b.salaryAvg - a.salaryAvg;
        return b.growthRate - a.growthRate;
      });
  }, [selectedCategory, selectedCity, selectedTrend, sortBy]);

  const chartData = filtered.slice(0, 10).map(j => ({
    name: j.titleAr,
    value: j.postingsCount,
  }));

  const trendColor = (trend: string) => {
    if (trend === 'صاعد') return 'badge-teal';
    if (trend === 'متراجع') return 'badge-rose';
    return 'badge-gray';
  };

  const competitionColor = (level: string) => {
    if (level === 'منخفض') return '#00d4aa';
    if (level === 'مرتفع') return '#fb7185';
    return '#f5a623';
  };

  const automationColor = (level: string) => {
    if (level === 'منخفض') return '#00d4aa';
    if (level === 'مرتفع') return '#fb7185';
    return '#f5a623';
  };

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="الوظائف الأكثر طلباً في المغرب"
            subtitle="تصنيف شامل للوظائف حسب حجم الطلب ومعدل النمو ومستوى الراتب — مع إمكانية الفلترة حسب القطاع والمدينة"
            badge="💼 سوق العمل 2025"
          />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
            {[
              { label: 'وظائف محللة', value: jobs.length, color: 'var(--teal-400)' },
              { label: 'إعلان توظيف', value: `${jobs.reduce((a,j)=>a+j.postingsCount,0).toLocaleString('ar-MA')}`, color: 'var(--gold-400)' },
              { label: 'قطاع مهني', value: categories.length - 1, color: '#a78bfa' },
              { label: 'في نمو متسارع', value: jobs.filter(j => j.growthRate > 30).length, color: 'var(--rose-400)' },
            ].map((s, i) => (
              <div key={i} className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'flex-start' }}>
            {/* Category filter */}
            <div style={{ flex: '1', minWidth: '200px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>القطاع</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.labelAr}
                  </button>
                ))}
              </div>
            </div>

            {/* City filter */}
            <div style={{ minWidth: '200px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>المدينة</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {cities.map(city => (
                  <button
                    key={city}
                    className={`filter-btn ${selectedCity === city ? 'active' : ''}`}
                    onClick={() => setSelectedCity(city)}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            {/* Trend filter */}
            <div style={{ minWidth: '160px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>الاتجاه</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[['all', 'الكل'], ['صاعد', 'صاعد ↑'], ['مستقر', 'مستقر'], ['متراجع', 'متراجع ↓']].map(([val, lbl]) => (
                  <button
                    key={val}
                    className={`filter-btn ${selectedTrend === val ? 'active' : ''}`}
                    onClick={() => setSelectedTrend(val)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div style={{ minWidth: '160px' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>ترتيب حسب</div>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {[['demand', 'الطلب'], ['salary', 'الراتب'], ['growth', 'النمو']].map(([val, lbl]) => (
                  <button
                    key={val}
                    className={`filter-btn ${sortBy === val ? 'active' : ''}`}
                    onClick={() => setSortBy(val as typeof sortBy)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
          {/* Table */}
          <div>
            <div className="glass-card" style={{ overflow: 'hidden' }}>
              <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>نتائج الوظائف</h3>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{filtered.length} وظيفة</span>
              </div>
              <div className="table-wrapper">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>الوظيفة</th>
                      <th>القطاع</th>
                      <th>الطلب</th>
                      <th>متوسط الراتب</th>
                      <th>النمو</th>
                      <th>المنافسة</th>
                      <th>التوجه</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((job, index) => (
                      <tr key={job.id}>
                        <td style={{ color: 'var(--text-muted)', fontWeight: 700 }}>{index + 1}</td>
                        <td>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.92rem' }}>{job.titleAr}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>{job.topCity}</div>
                        </td>
                        <td>
                          <span className="badge badge-gray" style={{ fontSize: '0.72rem' }}>{job.categoryAr}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <div className="progress-bar" style={{ width: '60px' }}>
                              <div className="progress-fill" style={{ width: `${job.demandScore}%`, background: 'linear-gradient(90deg, var(--teal-500), var(--teal-400))' }} />
                            </div>
                            <span style={{ fontSize: '0.8rem', color: 'var(--teal-400)', fontWeight: 600 }}>{job.demandScore}</span>
                          </div>
                        </td>
                        <td style={{ color: 'var(--gold-400)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                          {job.salaryAvg.toLocaleString('ar-MA')} د.م
                        </td>
                        <td>
                          <span style={{
                            color: job.growthRate > 30 ? '#00d4aa' : job.growthRate < 0 ? '#fb7185' : '#f5a623',
                            fontWeight: 700,
                            fontSize: '0.9rem',
                          }}>
                            {job.growthRate > 0 ? '+' : ''}{job.growthRate}%
                          </span>
                        </td>
                        <td>
                          <span style={{ color: competitionColor(job.competitionLevel), fontSize: '0.82rem', fontWeight: 600 }}>
                            {job.competitionLevel}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${trendColor(job.trend)}`} style={{ fontSize: '0.72rem' }}>
                            {job.trend}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Chart */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>🏆 أكثر 10 وظائف إعلانًا</h3>
              <BarChartComponent
                data={chartData}
                horizontal={true}
                height={350}
                showValues={false}
                valueLabel="إعلان"
              />
            </div>

            {/* Insights */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>💡 تحليلات سريعة</h3>
              <InsightBox icon="🚀" title="وظائف صاعدة بقوة">
                الذكاء الاصطناعي والأمن السيبراني وCloud يشهدون نموًا بأعلى من 35% سنويًا مع منافسة منخفضة.
              </InsightBox>
              <InsightBox variant="warning" icon="⚠️" title="وظائف في تراجع">
                خدمة العملاء والمحاسبة التقليدية في انحسار تدريجي بسبب الأتمتة والذكاء الاصطناعي.
              </InsightBox>
              <InsightBox variant="gold" icon="💎" title="فرصة ذهبية">
                مهندس Cloud: نمو 40%، منافسة منخفضة، راتب متوسط 27,000 درهم. الأقل منافسة والأكثر نموًا.
              </InsightBox>
            </div>

            {/* Automation Risk */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>🤖 خطر الأتمتة</h3>
              {[
                { label: 'مخاطر منخفضة', count: jobs.filter(j=>j.automationRisk==='منخفض').length, color: '#00d4aa' },
                { label: 'مخاطر متوسطة', count: jobs.filter(j=>j.automationRisk==='متوسط').length, color: '#f5a623' },
                { label: 'مخاطر مرتفعة', count: jobs.filter(j=>j.automationRisk==='مرتفع').length, color: '#fb7185' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', flex: 1 }}>{item.label}</span>
                  <span style={{ color: item.color, fontWeight: 700 }}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
