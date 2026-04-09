import Link from 'next/link';
import KPICard from '@/components/ui/KPICard';
import { jobs } from '@/data/jobs';
import { cityData } from '@/data/cities';

const totalPostings = jobs.reduce((acc, j) => acc + j.postingsCount, 0);
const avgSalary = Math.round(jobs.reduce((acc, j) => acc + j.salaryAvg, 0) / jobs.length);
const topDemandJob = jobs.reduce((prev, curr) => prev.demandScore > curr.demandScore ? prev : curr);

const navCards = [
  { href: '/jobs', icon: '💼', title: 'الوظائف الأكثر طلباً', desc: 'تصنيف وتحليل أكثر الوظائف طلباً في السوق المغربي مع فلاتر حسب القطاع والمدينة.' },
  { href: '/salaries', icon: '💰', title: 'تحليل الرواتب', desc: 'مقارنة شاملة للرواتب: الحد الأدنى، المتوسط، والأقصى لكل منصب ومستوى خبرة.' },
  { href: '/skills', icon: '🎯', title: 'المهارات المطلوبة', desc: 'أكثر المهارات التقنية والناعمة طلباً وتأثيرها على مستوى الراتب.' },
  { href: '/market', icon: '📊', title: 'تحليل السوق', desc: 'رؤى تحليلية معمّقة: توزيع القطاعات، تمركز الطلب، والفرص الخفية.' },
  { href: '/forecast', icon: '🔮', title: 'التوقعات المستقبلية', desc: 'توقعات 5 و10 و30 سنة: الوظائف الصاعدة، المهددة بالأتمتة، وتأثير الذكاء الاصطناعي.' },
  { href: '/recommendations', icon: '🚀', title: 'التوصيات والنصائح', desc: 'خارطة طريق عملية للراغبين في رفع قيمتهم المهنية والوصول إلى راتب مرتفع.' },
];

const highlights = [
  { icon: '🤖', text: 'الذكاء الاصطناعي يُعيد رسم خارطة سوق العمل المغربي' },
  { icon: '☁️', text: 'وظائف السحابة والبنية التحتية في ارتفاع حاد' },
  { icon: '🛡️', text: 'الأمن السيبراني: أعلى نمو بأقل منافسة' },
  { icon: '⚡', text: 'الطاقات المتجددة: موجة توظيف جديدة قادمة' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="hero-mesh grid-pattern" style={{ padding: '5rem 0 4rem', position: 'relative', overflow: 'hidden' }}>
        {/* Decorative orb */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '-100px',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(0,212,170,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-80px',
          right: '-80px',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="section-container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Badge */}
          <div style={{ marginBottom: '1.5rem' }}>
            <span className="badge badge-teal">🇲🇦 سوق العمل المغربي 2025</span>
          </div>

          {/* Title */}
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.8rem)',
            fontWeight: 900,
            lineHeight: 1.2,
            maxWidth: '800px',
            marginBottom: '1.5rem',
          }}>
            <span style={{ color: 'var(--text-primary)' }}>اكتشف مستقبلك المهني</span>
            <br />
            <span className="gradient-text">بذكاء وبيانات حقيقية</span>
          </h1>

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.95rem, 2vw, 1.15rem)',
            maxWidth: '620px',
            lineHeight: 1.8,
            marginBottom: '2.5rem',
          }}>
            منصة <strong style={{ color: 'var(--teal-400)' }}>بُصيرة</strong> تحلل سوق العمل المغربي بعمق: أكثر الوظائف طلباً، الرواتب الحقيقية، المهارات التي ترفع قيمتك، والتوقعات المستقبلية للسنوات القادمة.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/jobs" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: 'var(--teal-500)',
              color: '#060d20',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
            }}>
              استكشف الوظائف →
            </Link>
            <Link href="/forecast" style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 28px',
              background: 'transparent',
              color: 'var(--text-primary)',
              borderRadius: '12px',
              fontWeight: 600,
              fontSize: '0.95rem',
              textDecoration: 'none',
              border: '1px solid var(--glass-border)',
              transition: 'all 0.2s ease',
            }}>
              🔮 التوقعات المستقبلية
            </Link>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section style={{ padding: '3rem 0', background: 'rgba(0,0,0,0.2)' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <KPICard
              title="إجمالي إعلانات التوظيف المحللة"
              value={`+${Math.round(totalPostings / 1000)}ك`}
              subtitle="عبر مختلف القطاعات المغربية"
              color="teal"
              icon="📋"
              trend="ارتفاع 28% مقارنة بالعام الماضي"
              trendUp={true}
            />
            <KPICard
              title="متوسط الراتب الشهري"
              value={`${avgSalary.toLocaleString('ar-MA')} د.م`}
              subtitle="لأكثر الوظائف طلبًا في التقنية"
              color="gold"
              icon="💰"
              trend="ارتفاع 15% في القطاع التقني"
              trendUp={true}
            />
            <KPICard
              title="أعلى وظيفة طلبًا"
              value={topDemandJob.titleAr}
              subtitle={`${topDemandJob.postingsCount.toLocaleString('ar-MA')} إعلان توظيف`}
              color="purple"
              icon="🏆"
            />
            <KPICard
              title="عدد المدن المحللة"
              value={cityData.length}
              subtitle="من طنجة حتى ورزازات"
              color="rose"
              icon="🗺️"
              trend="الدار البيضاء تستحوذ على 47% من الوظائف"
              trendUp={false}
            />
          </div>
        </div>
      </section>

      {/* Market Highlights Banner */}
      <section style={{ padding: '1.5rem 0', background: 'rgba(0,212,170,0.04)', borderTop: '1px solid rgba(0,212,170,0.1)', borderBottom: '1px solid rgba(0,212,170,0.1)' }}>
        <div className="section-container">
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ color: 'var(--teal-400)', fontWeight: 700, fontSize: '0.85rem', whiteSpace: 'nowrap' }}>🔥 أبرز المؤشرات:</span>
            {highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <span>{h.icon}</span>
                <span>{h.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section style={{ padding: '4rem 0' }}>
        <div className="section-container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span className="badge badge-gray" style={{ marginBottom: '1rem', display: 'inline-block' }}>أقسام المنصة</span>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
              كل ما تحتاجه في مكان واحد
            </h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
              من البيانات الخام إلى التوصيات الاستراتيجية — رحلة تحليلية متكاملة لسوق العمل المغربي
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {navCards.map((card) => (
              <Link key={card.href} href={card.href} style={{ textDecoration: 'none' }}>
                <div className="glass-card" style={{ padding: '1.75rem', height: '100%' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{card.icon}</div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                    {card.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                    {card.desc}
                  </p>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: 'var(--teal-400)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    marginTop: '1rem',
                  }}>
                    استكشف ←
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Snapshot */}
      <section style={{ padding: '3rem 0', background: 'rgba(0,0,0,0.15)' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
            <div>
              <span className="badge badge-teal" style={{ marginBottom: '1rem', display: 'inline-block' }}>لماذا بُصيرة؟</span>
              <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, marginBottom: '1rem' }}>
                قرارات مهنية مبنية على بيانات حقيقية
              </h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                بُصيرة تجمع وتحلل بيانات سوق العمل من مصادر موثوقة لتقديم رؤى عملية ودقيقة للباحثين عن عمل والطلاب والمهنيين المغاربة.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  'بيانات محدّثة من منصات التوظيف المغربية',
                  'تحليل الرواتب حسب الخبرة والمدينة والقطاع',
                  'توقعات مستقبلية مبنية على الاتجاهات العالمية',
                  'توصيات عملية وخارطة طريق مهنية واضحة',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <span style={{ color: 'var(--teal-400)', fontWeight: 700, flexShrink: 0, marginTop: '2px' }}>✓</span>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mini stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {[
                { value: '55%', label: 'ارتفاع الطلب على الذكاء الاصطناعي', color: 'teal' },
                { value: '42%', label: 'نمو وظائف الطاقات المتجددة', color: 'gold' },
                { value: '38%', label: 'نمو الأمن السيبراني سنويًا', color: 'purple' },
                { value: '-5%', label: 'تراجع وظائف مراكز الاتصال', color: 'rose' },
              ].map((stat, i) => (
                <div key={i} className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                  <div style={{
                    fontSize: '1.8rem',
                    fontWeight: 800,
                    color: `var(--${stat.color === 'teal' ? 'teal-400' : stat.color === 'gold' ? 'gold-400' : stat.color === 'purple' ? 'purple-500' : 'rose-400'})`,
                    marginBottom: '6px',
                  }}>
                    {stat.value}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem', lineHeight: 1.4 }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 0', textAlign: 'center' }}>
        <div className="section-container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(0,212,170,0.08), rgba(139,92,246,0.08))',
            border: '1px solid rgba(0,212,170,0.15)',
            borderRadius: '24px',
            padding: '3rem 2rem',
          }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: '1rem' }}>
              ابدأ رحلتك المهنية بثقة
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '500px', margin: '0 auto 2rem' }}>
              سواء كنت طالبًا أو مطورًا مبتدئًا أو محترفًا يبحث عن فرصة أفضل — بُصيرة تساعدك على اتخاذ القرار الصحيح
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/recommendations" style={{
                padding: '14px 28px',
                background: 'var(--teal-500)',
                color: '#060d20',
                borderRadius: '12px',
                fontWeight: 700,
                textDecoration: 'none',
              }}>
                🚀 ابدأ بالتوصيات
              </Link>
              <Link href="/market" style={{
                padding: '14px 28px',
                background: 'transparent',
                color: 'var(--text-primary)',
                borderRadius: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                border: '1px solid var(--glass-border)',
              }}>
                📊 تحليل السوق
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
