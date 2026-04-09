import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "بُصيرة | منصة تحليل سوق العمل المغربي",
  description: "منصة ذكاء سوق العمل المغربي — تحليل شامل للوظائف والرواتب والمهارات والتوقعات المستقبلية في المغرب",
  keywords: "سوق العمل المغرب، وظائف المغرب، رواتب المغرب، مهن المستقبل، تحليل سوق العمل",
  openGraph: {
    title: "بُصيرة | منصة تحليل سوق العمل المغربي",
    description: "تحليل شامل ومعمّق لسوق العمل في المغرب",
    locale: "ar_MA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
