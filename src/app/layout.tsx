import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nguyễn Quang Hải | Flutter Developer & Fullstack Mobile Engineer",
  description:
    "Portfolio of Nguyễn Quang Hải - Flutter Developer specializing in iOS & Android cross-platform apps, Riverpod, BLoC, Clean Architecture, and Next.js fullstack solutions.",
  keywords: [
    "Nguyễn Quang Hải",
    "Flutter Developer",
    "Mobile Developer Vietnam",
    "Flutter Riverpod",
    "BLoC Clean Architecture",
    "Next.js Developer",
    "BKT SmartKids Mobile",
    "TVMN Mobile",
    "Software Engineer",
  ],
  authors: [{ name: "Nguyễn Quang Hải", url: "https://github.com/iamHaiNQ" }],
  creator: "Nguyễn Quang Hải",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://github.com/iamHaiNQ",
    title: "Nguyễn Quang Hải | Flutter Developer & Mobile Specialist",
    description:
      "Explore production-grade Flutter mobile apps, interactive UI simulators, and fullstack architectures by Nguyễn Quang Hải.",
    siteName: "Nguyen Quang Hai Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyễn Quang Hải | Flutter Developer",
    description: "Flutter & Mobile Application Engineer with Fullstack Next.js capabilities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth dark`}>
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
