export interface TechnicalSkill {
  name: string;
  frequency: number; // number of job postings requiring this skill
  salaryImpact: number; // % salary increase if you have this skill
  trend: 'صاعد' | 'مستقر' | 'متراجع';
  category: string;
  categoryAr: string;
}

export interface SoftSkill {
  name: string;
  nameAr: string;
  frequency: number;
  importance: 'عالية' | 'متوسطة' | 'منخفضة';
}

export const technicalSkills: TechnicalSkill[] = [
  { name: 'Python', frequency: 4820, salaryImpact: 35, trend: 'صاعد', category: 'programming', categoryAr: 'البرمجة' },
  { name: 'SQL', frequency: 4100, salaryImpact: 20, trend: 'مستقر', category: 'data', categoryAr: 'البيانات' },
  { name: 'JavaScript', frequency: 3950, salaryImpact: 22, trend: 'مستقر', category: 'programming', categoryAr: 'البرمجة' },
  { name: 'React', frequency: 3200, salaryImpact: 28, trend: 'صاعد', category: 'frontend', categoryAr: 'الواجهة الأمامية' },
  { name: 'Docker', frequency: 2800, salaryImpact: 30, trend: 'صاعد', category: 'devops', categoryAr: 'DevOps' },
  { name: 'Power BI', frequency: 2600, salaryImpact: 18, trend: 'صاعد', category: 'data', categoryAr: 'البيانات' },
  { name: 'AWS', frequency: 2400, salaryImpact: 40, trend: 'صاعد', category: 'cloud', categoryAr: 'السحابة' },
  { name: 'Git', frequency: 4500, salaryImpact: 10, trend: 'مستقر', category: 'tools', categoryAr: 'الأدوات' },
  { name: 'Node.js', frequency: 2800, salaryImpact: 25, trend: 'مستقر', category: 'backend', categoryAr: 'الخادم' },
  { name: 'Machine Learning', frequency: 1800, salaryImpact: 45, trend: 'صاعد', category: 'ai', categoryAr: 'الذكاء الاصطناعي' },
  { name: 'Excel', frequency: 5200, salaryImpact: 5, trend: 'متراجع', category: 'tools', categoryAr: 'الأدوات' },
  { name: 'TypeScript', frequency: 2100, salaryImpact: 22, trend: 'صاعد', category: 'programming', categoryAr: 'البرمجة' },
  { name: 'Kubernetes', frequency: 1200, salaryImpact: 42, trend: 'صاعد', category: 'devops', categoryAr: 'DevOps' },
  { name: 'TensorFlow / PyTorch', frequency: 980, salaryImpact: 50, trend: 'صاعد', category: 'ai', categoryAr: 'الذكاء الاصطناعي' },
  { name: 'Figma', frequency: 1620, salaryImpact: 15, trend: 'صاعد', category: 'design', categoryAr: 'التصميم' },
  { name: 'PostgreSQL / MySQL', frequency: 3100, salaryImpact: 18, trend: 'مستقر', category: 'data', categoryAr: 'البيانات' },
  { name: 'Linux', frequency: 3800, salaryImpact: 20, trend: 'مستقر', category: 'systems', categoryAr: 'الأنظمة' },
  { name: 'Cybersecurity / SIEM', frequency: 920, salaryImpact: 38, trend: 'صاعد', category: 'security', categoryAr: 'الأمن السيبراني' },
  { name: 'SAP', frequency: 1100, salaryImpact: 25, trend: 'مستقر', category: 'erp', categoryAr: 'ERP' },
  { name: 'Flutter / React Native', frequency: 1450, salaryImpact: 22, trend: 'صاعد', category: 'mobile', categoryAr: 'الجوال' },
  { name: 'Azure', frequency: 1800, salaryImpact: 38, trend: 'صاعد', category: 'cloud', categoryAr: 'السحابة' },
  { name: 'LLMs / GenAI', frequency: 740, salaryImpact: 55, trend: 'صاعد', category: 'ai', categoryAr: 'الذكاء الاصطناعي' },
  { name: 'Terraform', frequency: 860, salaryImpact: 35, trend: 'صاعد', category: 'devops', categoryAr: 'DevOps' },
  { name: 'Agile / Scrum', frequency: 3400, salaryImpact: 12, trend: 'مستقر', category: 'methodology', categoryAr: 'المنهجيات' },
  { name: 'Tableau', frequency: 1200, salaryImpact: 20, trend: 'مستقر', category: 'data', categoryAr: 'البيانات' },
];

export const softSkills: SoftSkill[] = [
  { name: 'Communication', nameAr: 'التواصل الفعّال', frequency: 7800, importance: 'عالية' },
  { name: 'Problem Solving', nameAr: 'حل المشكلات', frequency: 6900, importance: 'عالية' },
  { name: 'Team Work', nameAr: 'العمل الجماعي', frequency: 6500, importance: 'عالية' },
  { name: 'Analytical Thinking', nameAr: 'التفكير التحليلي', frequency: 5800, importance: 'عالية' },
  { name: 'Adaptability', nameAr: 'القدرة على التكيّف', frequency: 5200, importance: 'عالية' },
  { name: 'Time Management', nameAr: 'إدارة الوقت', frequency: 4900, importance: 'متوسطة' },
  { name: 'Leadership', nameAr: 'القيادة', frequency: 4200, importance: 'متوسطة' },
  { name: 'Critical Thinking', nameAr: 'التفكير النقدي', frequency: 3800, importance: 'متوسطة' },
  { name: 'Creativity', nameAr: 'الإبداع والابتكار', frequency: 3500, importance: 'متوسطة' },
  { name: 'Attention to Detail', nameAr: 'الانتباه للتفاصيل', frequency: 3200, importance: 'متوسطة' },
  { name: 'Stress Resistance', nameAr: 'مقاومة ضغط العمل', frequency: 2900, importance: 'متوسطة' },
  { name: 'Languages (FR/EN)', nameAr: 'التحكم في اللغات (فرنسية/إنجليزية)', frequency: 6700, importance: 'عالية' },
  { name: 'Empathy', nameAr: 'التعاطف والذكاء العاطفي', frequency: 2200, importance: 'منخفضة' },
  { name: 'Initiative', nameAr: 'روح المبادرة', frequency: 4100, importance: 'متوسطة' },
  { name: 'Negotiation', nameAr: 'مهارات التفاوض', frequency: 2800, importance: 'منخفضة' },
];

export const skillSalaryCorrelation = [
  { skill: 'LLMs / GenAI', avgSalary: 32000, category: 'ai' },
  { skill: 'Kubernetes', avgSalary: 28000, category: 'devops' },
  { skill: 'AWS/Azure', avgSalary: 27000, category: 'cloud' },
  { skill: 'ML / TensorFlow', avgSalary: 26000, category: 'ai' },
  { skill: 'Cybersecurity', avgSalary: 24000, category: 'security' },
  { skill: 'Terraform', avgSalary: 23000, category: 'devops' },
  { skill: 'Python', avgSalary: 21000, category: 'programming' },
  { skill: 'React', avgSalary: 18000, category: 'frontend' },
  { skill: 'Docker', avgSalary: 19000, category: 'devops' },
  { skill: 'Power BI', avgSalary: 16000, category: 'data' },
  { skill: 'SQL', avgSalary: 15000, category: 'data' },
  { skill: 'Agile/Scrum', avgSalary: 14000, category: 'methodology' },
  { skill: 'Excel', avgSalary: 9000, category: 'tools' },
];
