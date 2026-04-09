import SectionTitle from '@/components/ui/SectionTitle';
import InsightBox from '@/components/ui/InsightBox';

const roadmapJunior = [
  {
    phase: 'المرحلة الأولى (0-6 أشهر)',
    icon: '🌱',
    steps: [
      'اختر تخصصًا واحدًا فقط وتعمّق فيه (لا تتشتت بين عدة مجالات)',
      'تعلّم Python أو JavaScript — كلاهما يفتح أبواباً عديدة',
      'أنهِ مشروعًا عمليًا صغيرًا (حتى لو بسيطًا) وضعه على GitHub',
      'تعلّم أساسيات Git، Linux، وSQL — هذه الثلاثة لا تفاوض فيها',
    ],
    color: 'var(--teal-400)',
  },
  {
    phase: 'المرحلة الثانية (6-18 شهرًا)',
    icon: '🚀',
    steps: [
      'أضف مهارة سحابة: AWS أو Azure (شهادة مجانية أو منخفضة التكلفة)',
      'ابدأ بالتشبيك المهني: LinkedIn، مجتمعات التقنية المغربية، Meetups',
      'قدّم لوظائف مبتدئة حتى قبل أن تشعر بالجاهزية — الرفض جزء من العملية',
      'ابنِ 2-3 مشاريع تُحل مشاكل حقيقية وتعكس مهاراتك الجديدة',
    ],
    color: '#a78bfa',
  },
  {
    phase: 'المرحلة الثالثة (18 شهرًا - 3 سنوات)',
    icon: '💎',
    steps: [
      'تخصص في مجال ضيق: AI, Security, DevOps — الخبرة الضيقة تُدفع أكثر',
      'فكّر في freelancing أو مشاريع دولية (Upwork, Malt) لرفع مستوى الدخل',
      'انتبه لعلامتك الشخصية: كيف يراك المجال؟ شارك معرفتك علنًا',
      'ابدأ التحضير لشهادات معترف بها دوليًا (AWS Certified, CISSP, PMP...)',
    ],
    color: 'var(--gold-400)',
  },
];

const topFieldsNow = [
  { name: 'الذكاء الاصطناعي وتعلم الآلة', icon: '🤖', reason: 'أعلى رواتب، أقل منافسة، نمو متسارع', rating: 10, color: '#8b5cf6' },
  { name: 'الأمن السيبراني', icon: '🛡️', reason: 'طلب يفوق العرض بكثير في المغرب', rating: 9.5, color: '#fb7185' },
  { name: 'هندسة السحابة والبنية التحتية', icon: '☁️', reason: 'كل مؤسسة تتحوّل للسحابة الآن', rating: 9, color: '#00d4aa' },
  { name: 'تحليل البيانات وData Engineering', icon: '📊', reason: 'اتخاذ القرار بالبيانات أصبح معياراً للمؤسسات', rating: 8.5, color: '#f5a623' },
  { name: 'التطوير البرمجي (Full Stack)', icon: '💻', reason: 'الطلب الدائم مع تحوّل نحو AI-assisted coding', rating: 8, color: '#00d4aa' },
];

const mistakes = [
  { icon: '❌', title: 'التعلم بلا مشاريع عملية', desc: 'الشهادات الورقية وحدها لا تقنع أصحاب العمل. الكود الحقيقي يتحدث عن نفسه.' },
  { icon: '❌', title: 'اختيار المجال فقط بسبب الشهرة', desc: 'التسويق الرقمي مشهور لكنه مشبع. اختر حسب الطلب لا الشهرة.' },
  { icon: '❌', title: 'تجاهل اللغة الإنجليزية', desc: 'ما لا يقل عن 60% من وظائف التقنية الجيدة في المغرب تتطلب الإنجليزية أو الفرنسية.' },
  { icon: '❌', title: 'الانتظار حتى تكون "جاهزًا"', desc: 'لا أحد جاهز 100%. قدّم طلباتك مبكراً — الرفض درس لا عقوبة.' },
  { icon: '❌', title: 'إهمال الشبكة المهنية', desc: 'في المغرب، "من تعرف" له وزن كبير. LinkedIn وMeetups والمجتمعات التقنية مهمة.' },
  { icon: '❌', title: 'قبول أول عرض دون مفاوضة', desc: 'المفاوضة على الراتب مقبولة وطبيعية. الرواتب الأولى تؤثر على كل ما يليها.' },
];

const salaryTips = [
  'اجمع بين مهارتين متكاملتين (مثال: Python + Cloud) — هذا ما يرفع الراتب بشكل حقيقي',
  'بنِ سمعة في مجالك: المقالات، المحاضرات، الـOpen Source تجعلك محطّ طلب لا باحثًا عن عمل',
  'افهم النموذج المالي للشركة التي تتفاوض معها — الشركات الكبرى تدفع أكثر من الشركات الصغيرة',
  'اطلب مراجعة الراتب كل 12-18 شهرًا بأدلة على مساهماتك الفعلية',
  'الانتقال الاستراتيجي بين الشركات كل 2-3 سنوات رفع رواتب كثيرين بنسبة 30-50%',
  'العمل الحر بالتوازي (Freelancing جانبي) يُحسّن تقديرك لقيمتك ويُضخ دخلًا إضافيًا',
];

export default function RecommendationsPage() {
  return (
    <div style={{ padding: '3rem 0' }}>
      <div className="section-container">
        {/* Header */}
        <div className="page-hero" style={{ padding: '2.5rem', borderRadius: '20px', marginBottom: '2.5rem' }}>
          <SectionTitle
            title="التوصيات والخارطة المهنية"
            subtitle="نصائح عملية ومدروسة للباحثين عن عمل والطلاب والمهنيين المغاربة — مبنية على تحليل بيانات السوق"
            badge="🚀 خارطة الطريق المهنية"
          />
        </div>

        {/* Top fields now */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>🏆 أفضل المجالات اليوم في المغرب</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {topFieldsNow.map((field, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  background: `${field.color}15`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  flexShrink: 0,
                }}>
                  {field.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px', color: 'var(--text-primary)' }}>{field.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{field.reason}</div>
                </div>
                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: field.color }}>{field.rating}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/ 10</div>
                </div>
                <div style={{ width: '120px', flexShrink: 0 }}>
                  <div className="progress-bar" style={{ height: '8px' }}>
                    <div className="progress-fill" style={{ width: `${field.rating * 10}%`, background: field.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Roadmap */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>🗺️ خارطة طريق المبتدئ والطالب</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {roadmapJunior.map((phase, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>{phase.icon}</span>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: phase.color }}>{phase.phase}</h3>
                  </div>
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {phase.steps.map((step, j) => (
                    <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <span style={{ color: phase.color, flexShrink: 0, fontWeight: 700, fontSize: '0.9rem', lineHeight: '1.5' }}>✓</span>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: 1.6 }}>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Salary tips */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>💰 كيف تصل إلى راتب قوي في المغرب</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {salaryTips.map((tip, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.25rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  background: 'rgba(245,166,35,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--gold-400)',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  flexShrink: 0,
                }}>
                  {i + 1}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.87rem', lineHeight: 1.7, margin: 0 }}>{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mistakes to avoid */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>⚠️ الأخطاء الشائعة التي يجب تجنبها</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {mistakes.map((m, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.25rem', border: '1px solid rgba(244,63,94,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <span style={{ fontSize: '1.1rem' }}>{m.icon}</span>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--rose-400)' }}>{m.title}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', lineHeight: 1.6, margin: 0 }}>{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 5-year best fields */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontWeight: 800, fontSize: '1.3rem', marginBottom: '1.25rem' }}>🔭 أفضل المجالات خلال 5 سنوات (2030)</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {[
              {
                field: 'الذكاء الاصطناعي التطبيقي (Applied AI)',
                desc: 'ليس البحث الأكاديمي فقط — بل تطبيق الـLLMs وComputer Vision في قطاعات المغرب: الفلاحة، الصحة، المالية.',
                icon: '🤖',
                color: '#8b5cf6',
              },
              {
                field: 'الطاقات المتجددة والهندسة الهجينة',
                desc: 'خطة المغرب 2030 تتطلب آلاف المهندسين المتخصصين في الطاقة الشمسية وأنظمة الشبكة الذكية.',
                icon: '⚡',
                color: '#f5a623',
              },
              {
                field: 'الأمن السيبراني والامتثال التنظيمي',
                desc: 'مع نضوج التحول الرقمي، كل مؤسسة ستحتاج محllega أمن. المغرب يبني إطاره التنظيمي الخاص.',
                icon: '🛡️',
                color: '#fb7185',
              },
              {
                field: 'هندسة البيانات وData Platforms',
                desc: 'الشركات بحاجة لمن يبني ويدير بنية بيانات قابلة للتوسع — مهنة ناشئة بطلب متسارع.',
                icon: '🗄️',
                color: '#00d4aa',
              },
            ].map((f, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                  <span style={{ fontSize: '1.5rem' }}>{f.icon}</span>
                  <h3 style={{ fontWeight: 700, fontSize: '0.92rem', color: f.color }}>{f.field}</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA insight */}
        <div className="glass-card" style={{
          padding: '2.5rem',
          background: 'linear-gradient(135deg, rgba(0,212,170,0.06), rgba(139,92,246,0.05))',
          border: '1px solid rgba(0,212,170,0.15)',
          textAlign: 'center',
        }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🌟</div>
          <h2 style={{ fontWeight: 800, fontSize: '1.4rem', marginBottom: '1rem' }}>
            الرسالة الأهم من هذا التحليل
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.8, maxWidth: '680px', margin: '0 auto 1.5rem' }}>
            السوق المغربي في تحوّل متسارع. الوظائف ليست متساوية — بعضها يصعد وبعضها يتراجع. القرار الأذكى ليس اختيار ما هو مشهور اليوم، بل ما سيكون مطلوبًا غدًا. التعليم الذاتي، التخصص الضيق، وبناء السمعة المهنية هي الأسلحة الحقيقية في هذا السوق.
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <span className="badge badge-teal">تعلّم باستمرار</span>
            <span className="badge badge-gold">تخصّص بعمق</span>
            <span className="badge badge-purple">ابنِ علامتك</span>
            <span className="badge badge-gray">تكيّف بسرعة</span>
          </div>
        </div>
      </div>
    </div>
  );
}
