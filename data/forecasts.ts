export interface ForecastPoint {
  year: number;
  demandScore: number;
  label?: string;
}

export interface JobForecast {
  titleAr: string;
  category: string;
  currentScore: number;
  forecast5y: number;
  forecast10y: number;
  forecast30y: number;
  automationRisk: 'منخفض' | 'متوسط' | 'مرتفع';
  trend: 'صاعد' | 'مستقر' | 'متراجع';
  reason: string;
}

export interface YearlyMarketData {
  year: number;
  techJobs: number;
  aiJobs: number;
  securityJobs: number;
  cloudJobs: number;
  traditionalJobs: number;
  avgSalary: number;
}

export const jobForecasts: JobForecast[] = [
  {
    titleAr: 'مهندس الذكاء الاصطناعي',
    category: 'data-ai',
    currentScore: 90,
    forecast5y: 99,
    forecast10y: 98,
    forecast30y: 95,
    automationRisk: 'منخفض',
    trend: 'صاعد',
    reason: 'التوسع السريع في تطبيقات الذكاء الاصطناعي في جميع القطاعات بالمغرب ودوليًا'
  },
  {
    titleAr: 'متخصص الأمن السيبراني',
    category: 'cybersecurity',
    currentScore: 88,
    forecast5y: 98,
    forecast10y: 97,
    forecast30y: 92,
    automationRisk: 'منخفض',
    trend: 'صاعد',
    reason: 'تزايد الهجمات الإلكترونية ومتطلبات التحول الرقمي والامتثال التنظيمي'
  },
  {
    titleAr: 'مهندس طاقات متجددة',
    category: 'engineering',
    currentScore: 74,
    forecast5y: 90,
    forecast10y: 95,
    forecast30y: 98,
    automationRisk: 'منخفض',
    trend: 'صاعد',
    reason: 'مشاريع المغرب للطاقة الشمسية وخطط 2030 للوصول إلى 52% من توليد الطاقة المتجددة'
  },
  {
    titleAr: 'مطور برمجيات متكامل',
    category: 'software-dev',
    currentScore: 95,
    forecast5y: 92,
    forecast10y: 85,
    forecast30y: 70,
    automationRisk: 'متوسط',
    trend: 'مستقر',
    reason: 'ستستمر الطلب لكن الذكاء الاصطناعي سيتولى جزءًا كبيرًا من المهام البرمجية الروتينية'
  },
  {
    titleAr: 'مهندس Cloud',
    category: 'infrastructure',
    currentScore: 78,
    forecast5y: 95,
    forecast10y: 92,
    forecast30y: 85,
    automationRisk: 'منخفض',
    trend: 'صاعد',
    reason: 'هجرة جميع المؤسسات المغربية إلى السحابة خلال السنوات القادمة'
  },
  {
    titleAr: 'عالم بيانات',
    category: 'data-ai',
    currentScore: 91,
    forecast5y: 97,
    forecast10y: 94,
    forecast30y: 88,
    automationRisk: 'منخفض',
    trend: 'صاعد',
    reason: 'اتخاذ القرارات المبنية على البيانات أصبح ضرورة لكل قطاع'
  },
  {
    titleAr: 'محاسب',
    category: 'business-finance',
    currentScore: 60,
    forecast5y: 45,
    forecast10y: 28,
    forecast30y: 12,
    automationRisk: 'مرتفع',
    trend: 'متراجع',
    reason: 'برامج المحاسبة المدعومة بالذكاء الاصطناعي ستحل محل معظم المهام اليدوية'
  },
  {
    titleAr: 'مسؤول خدمة العملاء',
    category: 'management',
    currentScore: 65,
    forecast5y: 42,
    forecast10y: 22,
    forecast30y: 8,
    automationRisk: 'مرتفع',
    trend: 'متراجع',
    reason: 'روبوتات الدردشة وأنظمة الذكاء الاصطناعي تحل محل عمل مراكز الاتصال بشكل متسارع'
  },
  {
    titleAr: 'متخصص تسويق رقمي',
    category: 'digital-marketing',
    currentScore: 72,
    forecast5y: 68,
    forecast10y: 60,
    forecast30y: 48,
    automationRisk: 'متوسط',
    trend: 'مستقر',
    reason: 'ستتولى الأتمتة الجزء التكراري، لكن الإستراتيجية الإبداعية ستبقى حكرًا على البشر'
  },
  {
    titleAr: 'مهندس مدني',
    category: 'engineering',
    currentScore: 62,
    forecast5y: 65,
    forecast10y: 68,
    forecast30y: 72,
    automationRisk: 'متوسط',
    trend: 'صاعد',
    reason: 'مشاريع البنية التحتية الكبرى في المغرب (خط القطار السريع، المدن الذكية، كأس العالم 2030)'
  }
];

export const marketYearlyData: YearlyMarketData[] = [
  { year: 2020, techJobs: 4200, aiJobs: 180, securityJobs: 320, cloudJobs: 280, traditionalJobs: 18500, avgSalary: 9200 },
  { year: 2021, techJobs: 5800, aiJobs: 280, securityJobs: 480, cloudJobs: 420, traditionalJobs: 18200, avgSalary: 9800 },
  { year: 2022, techJobs: 7900, aiJobs: 450, securityJobs: 680, cloudJobs: 620, traditionalJobs: 17800, avgSalary: 10600 },
  { year: 2023, techJobs: 10200, aiJobs: 780, securityJobs: 860, cloudJobs: 920, traditionalJobs: 17200, avgSalary: 11800 },
  { year: 2024, techJobs: 13400, aiJobs: 1420, securityJobs: 1100, cloudJobs: 1380, traditionalJobs: 16500, avgSalary: 13200 },
  { year: 2025, techJobs: 17800, aiJobs: 2800, securityJobs: 1500, cloudJobs: 1950, traditionalJobs: 15800, avgSalary: 14900 },
  { year: 2026, techJobs: 23000, aiJobs: 4800, securityJobs: 2100, cloudJobs: 2700, traditionalJobs: 14800, avgSalary: 17000 },
  { year: 2027, techJobs: 29000, aiJobs: 7800, securityJobs: 2900, cloudJobs: 3600, traditionalJobs: 13500, avgSalary: 19500 },
  { year: 2028, techJobs: 36000, aiJobs: 12000, securityJobs: 3900, cloudJobs: 4700, traditionalJobs: 12000, avgSalary: 22000 },
  { year: 2029, techJobs: 44000, aiJobs: 18000, securityJobs: 5100, cloudJobs: 6100, traditionalJobs: 10500, avgSalary: 25000 },
  { year: 2030, techJobs: 54000, aiJobs: 26000, securityJobs: 6500, cloudJobs: 7800, traditionalJobs: 9000, avgSalary: 28500 },
];

export const forecastNarrative = {
  fiveYear: {
    titleAr: 'التوقعات خلال 5 سنوات (2025-2030)',
    keyPoints: [
      'سيرتفع الطلب على مهندسي الذكاء الاصطناعي بنسبة 180% مع توسع المغرب في مشاريع Offshoring وDigital',
      'سيتضاعف سوق الأمن السيبراني بسبب الضغوط التنظيمية والهجمات المتزايدة',
      'ستتوسع فرص عمل السحابة مع انتقال المؤسسات المغربية الكبرى من الخوادم المحلية',
      'مشاريع كأس العالم 2030 ستخلق موجة من الطلب على مهندسي البنية التحتية والتقنية',
      'ستبدأ مهن المحاسبة التقليدية والمساعدة الإدارية في الانحسار تدريجيًا'
    ]
  },
  tenYear: {
    titleAr: 'التوقعات خلال 10 سنوات (2025-2035)',
    keyPoints: [
      'المغرب سيصبح مركزًا إقليميًا للذكاء الاصطناعي في أفريقيا',
      'ستختفي مهن بأكملها (تلقيم البيانات، خدمات call center بسيطة) بسبب الأتمتة',
      'ستبرز وظائف مستقبلية جديدة: مدير نماذج LLM، محلل أخلاقيات الذكاء الاصطناعي، مهندس طاقة هجين',
      'ستتصاعد الرواتب التقنية لتنافس أوروبا الشرقية، مما يجعل المغرب وجهة Nearshoring رئيسية',
      'ستوفر الطاقة المتجددة عشرات الآلاف من الوظائف الجديدة في جنوب المغرب'
    ]
  },
  thirtyYear: {
    titleAr: 'التوقعات على المدى البعيد (2025-2055)',
    keyPoints: [
      'إعادة هيكلة جذرية لسوق العمل: لن يشغل الإنسان إلا الوظائف الإبداعية والاستراتيجية واليدوية المتخصصة',
      'الذكاء الاصطناعي العام (AGI) قد يغير قواعد اللعبة بالكامل — التكيّف المستمر سيكون الكفاءة الوحيدة',
      'المغرب قد يُصدّر الكفاءات التقنية أفريقيًا وعربيًا كوجهة فكرية ومالية إقليمية',
      'مهارات التشغيل المشترك مع الآلات (Human-AI Collaboration) ستكون شرطًا أساسيًا لأي وظيفة',
      'انتشار نماذج عمل حرة وعن بُعد بالكامل، مع تراجع نموذج الوظيفة التقليدية'
    ]
  }
};
