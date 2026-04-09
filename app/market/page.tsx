'use client';

import { cityData, sectorData } from '@/data/cities';
import { jobs } from '@/data/jobs';
import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';
import BarChartComponent from '@/components/charts/BarChartComponent';
import PieChartComponent from '@/components/charts/PieChartComponent';

export default function MarketPage() {
  // City chart data
  const cityChartData = cityData.map(c => ({
    name: c.nameAr,
    value: c.totalPostings,
  }));

  // Sector pie data
  const sectorPieData = sectorData.map(s => ({
    name: s.nameAr,
    value: s.percentage,
  }));

  // Sector by avg salary
  const sectorSalaryData = [...sectorData]
    .sort((a, b) => b.avgSalary - a.avgSalary)
    .map(s => ({
      name: s.nameAr,
      value: s.avgSalary,
    }));

  // Opportunity vs competition
  const opportunityJobs = jobs
    .filter(j => j.competitionLevel === 'منخفض' && j.demandScore > 70)
    .sort((a, b) => b.demandScore - a.demandScore);

  const saturatedJobs = jobs
    .filter(j => j.competitionLevel === 'مرتفع')
    .sort((a, b) => b.postingsCount - a.postingsCount);

  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="تحليل معمّق لسوق العمل المغربي"
            subtitle="رؤى تحليلية شاملة: توزيع الطلب جغرافيًا وقطاعيًا — الفرص المخفية والمجالات المشبعة"
            badge="📊 تحليل السوق 2025"
          />
        </div>

        {/* City Analysis */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            🗺️ توزيع فرص العمل حسب المدينة
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '1.5rem', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <BarChartComponent
                data={cityChartData}
                horizontal={true}
                height={320}
                showValues={true}
                valueLabel="وظيفة"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cityData.map(city => (
                <div key={city.nameAr} className="glass-card" style={{ padding: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{city.nameAr}</span>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {city.topSectors.slice(0, 2).join(' · ')}
                      </div>
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--teal-400)' }}>
                        {city.totalPostings.toLocaleString('ar-MA')}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>إعلان</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '3px' }}>متوسط الراتب</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--gold-400)' }}>
                        {city.avgSalary.toLocaleString('ar-MA')} د.م
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '3px' }}>نمو</div>
                      <div style={{ fontSize: '0.82rem', fontWeight: 600, color: city.growthRate > 20 ? 'var(--teal-400)' : 'var(--text-secondary)' }}>
                        +{city.growthRate}%
                      </div>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '3px' }}>مؤشر التقنية</div>
                      <div className="progress-bar" style={{ marginTop: '6px' }}>
                        <div className="progress-fill" style={{ width: `${city.techHubScore}%`, background: 'var(--teal-500)' }} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Sector Analysis */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            🏭 توزيع فرص العمل حسب القطاع
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>توزيع إعلانات التوظيف (%)</h3>
              <PieChartComponent
                data={sectorPieData}
                donut={true}
                height={340}
                valueLabel="%"
              />
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '1.25rem' }}>متوسط الراتب حسب القطاع</h3>
              <BarChartComponent
                data={sectorSalaryData}
                horizontal={true}
                height={340}
                showValues={true}
                valueLabel="د.م"
              />
            </div>
          </div>

          {/* Sector table */}
          <div className="glass-card" style={{ overflow: 'hidden', marginTop: '1.5rem' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--glass-border)' }}>
              <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>تفاصيل القطاعات المهنية</h3>
            </div>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>القطاع</th>
                    <th>% الإعلانات</th>
                    <th>متوسط الراتب</th>
                    <th>عدد الإعلانات</th>
                    <th>معدل النمو</th>
                    <th>التوجه</th>
                  </tr>
                </thead>
                <tbody>
                  {[...sectorData].sort((a,b)=>b.percentage-a.percentage).map(sector => (
                    <tr key={sector.id}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{sector.nameAr}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div className="progress-bar" style={{ width: '60px' }}>
                            <div className="progress-fill" style={{ width: `${sector.percentage * 3}%`, background: 'var(--teal-500)' }} />
                          </div>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{sector.percentage}%</span>
                        </div>
                      </td>
                      <td style={{ color: 'var(--gold-400)', fontWeight: 600 }}>{sector.avgSalary.toLocaleString('ar-MA')} د.م</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{sector.postingsCount.toLocaleString('ar-MA')}</td>
                      <td>
                        <span style={{
                          color: sector.growthRate > 20 ? '#00d4aa' : sector.growthRate < 0 ? '#fb7185' : '#f5a623',
                          fontWeight: 700,
                        }}>
                          {sector.growthRate > 0 ? '+' : ''}{sector.growthRate}%
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${sector.demandTrend === 'صاعد' ? 'badge-teal' : sector.demandTrend === 'متراجع' ? 'badge-rose' : 'badge-gray'}`} style={{ fontSize: '0.72rem' }}>
                          {sector.demandTrend}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Opportunity vs Saturation */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            🔍 الفرص مقابل التشبع
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            {/* Hidden opportunities */}
            <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(0,212,170,0.15)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.3rem' }}>💎</span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>فرص ذهبية</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>طلب مرتفع + منافسة منخفضة</p>
                </div>
              </div>
              {opportunityJobs.map(job => (
                <div key={job.id} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  marginBottom: '12px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--teal-400)', flexShrink: 0, marginTop: '6px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '3px' }}>{job.titleAr}</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--teal-400)' }}>طلب: {job.demandScore}/100</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--gold-400)' }}>{job.salaryAvg.toLocaleString('ar-MA')} د.م</span>
                      <span style={{ fontSize: '0.72rem', color: '#a78bfa' }}>نمو: +{job.growthRate}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Saturated markets */}
            <div className="glass-card" style={{ padding: '1.5rem', border: '1px solid rgba(244,63,94,0.12)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.3rem' }}>⚠️</span>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem' }}>مجالات مشبعة</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>منافسة مرتفعة — يستلزم التميز</p>
                </div>
              </div>
              {saturatedJobs.map(job => (
                <div key={job.id} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '10px',
                  marginBottom: '12px',
                  paddingBottom: '12px',
                  borderBottom: '1px solid rgba(255,255,255,0.04)',
                }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fb7185', flexShrink: 0, marginTop: '6px' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '3px' }}>{job.titleAr}</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.72rem', color: 'var(--rose-400)' }}>منافسة مرتفعة</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--gold-400)' }}>{job.salaryAvg.toLocaleString('ar-MA')} د.م</span>
                      <span className={`badge ${job.trend === 'متراجع' ? 'badge-rose' : 'badge-gray'}`} style={{ fontSize: '0.65rem' }}>{job.trend}</span>
                    </div>
                  </div>
                </div>
              ))}
              <InsightBox variant="warning" icon="🎯">
                للتميز في هذه المجالات المشبعة: ركّز على تخصص ضيق أو اجمع مهارة تقنية مع خبرة القطاع.
              </InsightBox>
            </div>
          </div>
        </div>

        <div className="divider" />

        {/* Key Insights */}
        <div>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>
            💡 رؤى استراتيجية لسوق العمل المغربي
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {[
              {
                q: 'ما هي الوظائف الأكثر تكراراً في السوق المغربي؟',
                a: 'وظائف خدمة العملاء لديها أعلى حجم إعلانات (4,800+) تليها المحاسبة ثم التطوير البرمجي. لكن الأكثر تكراراً ليس الأفضل — انظر إلى جودة الفرصة لا كميتها.',
                variant: 'default',
              },
              {
                q: 'ما هي المهن التي تبدو مشهورة لكنها مشبعة؟',
                a: 'التسويق الرقمي، المحاسبة، وخدمة العملاء — مشهورة جداً بالجامعات لكن المنافسة فيها شديدة والرواتب محدودة. يلزم التخصص الدقيق للتميز.',
                variant: 'warning' as const,
              },
              {
                q: 'ما هي المدن التي توفر أكبر فرص العمل؟',
                a: 'الدار البيضاء تستحوذ على 47% من الوظائف. الرباط تركز على الإدارة والأمن. طنجة في صعود للصناعة والتقنية. ورزازات: نمو 45% بفضل الطاقة الشمسية.',
                variant: 'gold' as const,
              },
              {
                q: 'فجوة مهارات: أين يفتقر السوق المغربي؟',
                a: 'الذكاء الاصطناعي، هندسة السحابة، والأمن السيبراني — كلها شحيحة المهنيين. هذه الفجوة هي فرصتك: تدرّب فيها وستجد عروضاً بلا تقدّم طلبات.',
                variant: 'default',
              },
            ].map((insight, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--teal-400)', marginBottom: '8px' }}>
                  ❓ {insight.q}
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                  {insight.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
