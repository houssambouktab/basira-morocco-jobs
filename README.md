<div align="center">

# 🇲🇦 بُصيرة — منصة تحليل سوق العمل المغربي

**Basira — Moroccan Job Market Intelligence Platform**

[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38BDF8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

*A full Arabic RTL web application that analyzes the Moroccan job market with rich data visualizations, salary comparisons, skill analytics, and 5/10/30-year market forecasts.*

</div>

---

## ✨ Overview

**بُصيرة (Basira)** is a premium Arabic-first, RTL data intelligence platform built to help Moroccan job seekers, students, and professionals make smarter career decisions — backed by structured market data.

> Everything visible to the user is in **Arabic**. The layout is fully **RTL**. The design feels like a serious Moroccan labor market intelligence tool.

---

## 🖼️ Screenshots

| الصفحة الرئيسية | الوظائف | الرواتب |
|:---:|:---:|:---:|
| ![Home](./public/screenshots/home.png) | ![Jobs](./public/screenshots/jobs.png) | ![Salaries](./public/screenshots/salaries.png) |

| تحليل السوق | التوقعات | التوصيات |
|:---:|:---:|:---:|
| ![Market](./public/screenshots/market.png) | ![Forecast](./public/screenshots/forecast.png) | ![Recommendations](./public/screenshots/recommendations.png) |

---

## 📑 Pages

| Route | Arabic Title | Description |
|-------|-------------|-------------|
| `/` | الصفحة الرئيسية | Hero section, KPI cards, platform overview |
| `/jobs` | الوظائف الأكثر طلباً | 20+ jobs ranked by demand, filterable by category/city/trend |
| `/salaries` | تحليل الرواتب | Salary breakdown by role and experience level (Junior/Mid/Senior) |
| `/skills` | المهارات المطلوبة | Technical & soft skill frequency + salary correlation |
| `/market` | تحليل السوق | City/sector distribution, opportunity vs saturation analysis |
| `/forecast` | التوقعات المستقبلية | 5, 10, and 30-year market projections with AI impact |
| `/recommendations` | التوصيات والنصائح | Career roadmap, top fields, salary tips, mistakes to avoid |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript |
| **Styling** | Tailwind CSS v4 |
| **Charts** | Recharts |
| **Font** | Noto Kufi Arabic (Google Fonts) |
| **Icons** | Lucide React |
| **Animation** | Framer Motion |
| **Direction** | Full RTL (`dir="rtl"`, `lang="ar"`) |

---

## 📊 Data Coverage

All data is structured, realistic, and sourced from Moroccan market patterns:

- **20+ job roles** — demand score, salary ranges, skills, cities, trend, automation risk
- **25+ technical skills** — frequency in job postings + salary impact (%)
- **15 soft skills** — demand frequency + importance level
- **8 Moroccan cities** — total postings, avg salary, sector distribution, tech hub score
- **8 sectors** — market share, avg salary, growth rate, demand trend
- **Historical data 2020–2030** — job volume evolution across 5 categories
- **10 job forecasts** — current score + 5, 10, 30-year projections

> Data inspired by: Rekrute.ma, Emploi.ma, Glassdoor Morocco, HCP reports, LinkedIn Morocco, World Bank labor data.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/basira-morocco-jobs.git
cd basira-morocco-jobs

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
.
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (RTL, Arabic font, metadata)
│   ├── page.tsx                  # Homepage
│   ├── globals.css               # Global styles & design system
│   ├── jobs/page.tsx             # Jobs page
│   ├── salaries/page.tsx         # Salaries page
│   ├── skills/page.tsx           # Skills page
│   ├── market/page.tsx           # Market analysis page
│   ├── forecast/page.tsx         # Forecast page
│   └── recommendations/page.tsx  # Recommendations page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # RTL sticky navigation
│   │   └── Footer.tsx            # Footer with links & stats
│   ├── ui/
│   │   ├── KPICard.tsx           # Animated stat card
│   │   ├── SectionTitle.tsx      # Page section header
│   │   └── InsightBox.tsx        # Highlighted insight callout
│   └── charts/
│       ├── BarChartComponent.tsx       # Horizontal/vertical bar charts
│       ├── LineChartComponent.tsx      # Multi-line trend charts
│       └── PieChartComponent.tsx       # Pie/donut charts
│
└── data/
    ├── jobs.ts                   # 20+ job roles with full data
    ├── skills.ts                 # Technical & soft skills datasets
    ├── cities.ts                 # City & sector market data
    └── forecasts.ts              # 5/10/30-year projections
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--navy-950` | `#060d20` | Page background |
| `--navy-800` | `#0f1c3f` | Card backgrounds |
| `--teal-500` | `#00d4aa` | Primary accent, CTAs |
| `--gold-400` | `#f7bc5a` | Salary highlights |
| `--rose-400` | `#fb7185` | Warnings, declining trends |
| `--glass-bg` | `rgba(255,255,255,0.04)` | Glassmorphism cards |


---

## 💡 Key Features

- ✅ **Full Arabic RTL** — `lang="ar"`, `dir="rtl"` throughout
- ✅ **Interactive filters** — by category, city, sector, experience level, trend
- ✅ **Salary tables** — sortable min/mid/senior comparison for all roles
- ✅ **Skill correlation** — which skills command higher salaries in Morocco
- ✅ **Opportunity analysis** — high demand vs low competition identification
- ✅ **Future forecasts** — data-driven 5/10/30 year job market projections
- ✅ **AI impact section** — what AI will accelerate, eliminate, and create
- ✅ **Career roadmap** — 3-phase guide for beginners and career changers
- ✅ **Mobile responsive** — works on all screen sizes
- ✅ **Zero API calls** — fully offline-capable, all data is local

---

## 🔮 Insights Covered

The platform answers questions like:

- ما هي الوظائف الأكثر تكراراً في السوق المغربي؟
- ما هي المهارات التي ترفع الأجر أكثر؟
- ما هي المدن التي توفر أكبر فرص العمل؟
- ما هي المجالات الواعدة مستقبلاً؟
- ما هي الوظائف المهددة بالأتمتة؟

---

## 📄 License

MIT © 2025 — Feel free to fork, modify, and use for educational or professional purposes.

---

<div align="center">

**صُنع بـ ❤️ لسوق العمل المغربي**

*Built with love for the Moroccan job market*

</div>
