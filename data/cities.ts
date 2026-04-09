export interface CityData {
  nameAr: string;
  nameFr: string;
  totalPostings: number;
  avgSalary: number;
  topSectors: string[];
  growthRate: number;
  remoteJobs: number; // percentage
  techHubScore: number; // 0-100
}

export interface SectorData {
  id: string;
  nameAr: string;
  nameFr: string;
  percentage: number;
  avgSalary: number;
  demandTrend: 'صاعد' | 'مستقر' | 'متراجع';
  postingsCount: number;
  growthRate: number;
}

export const cityData: CityData[] = [
  {
    nameAr: 'الدار البيضاء',
    nameFr: 'Casablanca',
    totalPostings: 18400,
    avgSalary: 15200,
    topSectors: ['التقنية', 'المالية', 'الخدمات', 'الصناعة'],
    growthRate: 22,
    remoteJobs: 35,
    techHubScore: 92
  },
  {
    nameAr: 'الرباط',
    nameFr: 'Rabat',
    totalPostings: 7200,
    avgSalary: 13800,
    topSectors: ['الإدارة العامة', 'الأمن السيبراني', 'التقنية', 'التعليم'],
    growthRate: 18,
    remoteJobs: 40,
    techHubScore: 78
  },
  {
    nameAr: 'طنجة',
    nameFr: 'Tanger',
    totalPostings: 5100,
    avgSalary: 11500,
    topSectors: ['الصناعة التحويلية', 'اللوجستيك', 'التقنية', 'السياحة'],
    growthRate: 30,
    remoteJobs: 20,
    techHubScore: 58
  },
  {
    nameAr: 'مراكش',
    nameFr: 'Marrakech',
    totalPostings: 3200,
    avgSalary: 10200,
    topSectors: ['السياحة والضيافة', 'العقار', 'التسويق', 'البناء'],
    growthRate: 15,
    remoteJobs: 25,
    techHubScore: 42
  },
  {
    nameAr: 'أكادير',
    nameFr: 'Agadir',
    totalPostings: 1800,
    avgSalary: 9800,
    topSectors: ['الصيد البحري', 'الزراعة', 'السياحة', 'الطاقة المتجددة'],
    growthRate: 20,
    remoteJobs: 18,
    techHubScore: 32
  },
  {
    nameAr: 'فاس',
    nameFr: 'Fès',
    totalPostings: 1900,
    avgSalary: 9200,
    topSectors: ['التعليم', 'الصناعة', 'الحرف التقليدية', 'البناء'],
    growthRate: 10,
    remoteJobs: 15,
    techHubScore: 30
  },
  {
    nameAr: 'مكناس',
    nameFr: 'Meknès',
    totalPostings: 980,
    avgSalary: 8600,
    topSectors: ['الزراعة', 'الصناعة الغذائية', 'التعليم'],
    growthRate: 8,
    remoteJobs: 12,
    techHubScore: 22
  },
  {
    nameAr: 'ورزازات',
    nameFr: 'Ouarzazate',
    totalPostings: 320,
    avgSalary: 12000,
    topSectors: ['الطاقة الشمسية', 'السياحة', 'السينما'],
    growthRate: 45,
    remoteJobs: 10,
    techHubScore: 25
  }
];

export const sectorData: SectorData[] = [
  {
    id: 'tech',
    nameAr: 'التقنية والرقمية',
    nameFr: 'Tech & Digital',
    percentage: 28,
    avgSalary: 18500,
    demandTrend: 'صاعد',
    postingsCount: 12400,
    growthRate: 35
  },
  {
    id: 'finance',
    nameAr: 'المالية والبنوك',
    nameFr: 'Finance & Banques',
    percentage: 16,
    avgSalary: 14200,
    demandTrend: 'مستقر',
    postingsCount: 7100,
    growthRate: 8
  },
  {
    id: 'industry',
    nameAr: 'الصناعة والتصنيع',
    nameFr: 'Industrie & Manufacturing',
    percentage: 14,
    avgSalary: 11000,
    demandTrend: 'مستقر',
    postingsCount: 6200,
    growthRate: 12
  },
  {
    id: 'services',
    nameAr: 'الخدمات والتجارة',
    nameFr: 'Services & Commerce',
    percentage: 12,
    avgSalary: 7500,
    demandTrend: 'متراجع',
    postingsCount: 5300,
    growthRate: -3
  },
  {
    id: 'construction',
    nameAr: 'البناء والأشغال',
    nameFr: 'BTP & Construction',
    percentage: 10,
    avgSalary: 10800,
    demandTrend: 'مستقر',
    postingsCount: 4400,
    growthRate: 7
  },
  {
    id: 'tourism',
    nameAr: 'السياحة والضيافة',
    nameFr: 'Tourisme & Hôtellerie',
    percentage: 8,
    avgSalary: 7200,
    demandTrend: 'صاعد',
    postingsCount: 3500,
    growthRate: 18
  },
  {
    id: 'energy',
    nameAr: 'الطاقة والبيئة',
    nameFr: 'Énergie & Environnement',
    percentage: 7,
    avgSalary: 16500,
    demandTrend: 'صاعد',
    postingsCount: 3100,
    growthRate: 42
  },
  {
    id: 'education',
    nameAr: 'التعليم والبحث',
    nameFr: 'Éducation & Recherche',
    percentage: 5,
    avgSalary: 9500,
    demandTrend: 'مستقر',
    postingsCount: 2200,
    growthRate: 5
  }
];

export const cityHeatmap = [
  { city: 'الدار البيضاء', tech: 95, finance: 90, industry: 75, services: 85, construction: 70 },
  { city: 'الرباط', tech: 78, finance: 85, industry: 45, services: 80, construction: 65 },
  { city: 'طنجة', tech: 55, finance: 40, industry: 90, services: 60, construction: 75 },
  { city: 'مراكش', tech: 38, finance: 35, industry: 30, services: 85, construction: 70 },
  { city: 'أكادير', tech: 28, finance: 30, industry: 55, services: 68, construction: 60 },
  { city: 'فاس', tech: 25, finance: 28, industry: 55, services: 50, construction: 55 },
];
