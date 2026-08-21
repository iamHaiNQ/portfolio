"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolioData";
import FloatingTechBadges from "./FloatingTechBadges";
import { GithubIcon } from "@/components/common/Icons";
import {
  ArrowRight,
  Mail,
  Phone,
  Sparkles,
  CheckCircle2,
  FileDown,
  Smartphone,
  MapPin,
} from "lucide-react";

export default function HeroSection() {
  const { language, t } = useLanguage();
  const [typedIndex, setTypedIndex] = useState(0);
  const titles = [
    "Flutter Mobile Specialist",
    "Riverpod & BLoC Architect",
    "Fullstack Next.js Developer",
    "Cross-Platform App Engineer",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypedIndex((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, [titles.length]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="relative min-h-[90vh] pt-32 pb-20 flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Bio, Roles, CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 backdrop-blur-md shadow-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-semibold text-emerald-400 tracking-wide">
                {t.hero.availableBadge}
              </span>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-1 mb-4">
              <span className="text-slate-400 text-base sm:text-lg font-medium">
                {t.hero.greeting}
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-none">
                {PERSONAL_INFO.name}
              </h1>
            </div>

            {/* Dynamic Animated Role */}
            <div className="h-10 sm:h-12 flex items-center mb-5">
              <div className="px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/30 text-sky-400 font-mono text-base sm:text-xl font-bold flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-sky-400" />
                <motion.span
                  key={typedIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  {titles[typedIndex]}
                </motion.span>
              </div>
            </div>

            {/* Bio Summary */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-light">
              {language === "vi" ? PERSONAL_INFO.summaryVi : PERSONAL_INFO.summaryEn}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mb-8 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                {language === "vi" ? PERSONAL_INFO.location : PERSONAL_INFO.locationEn}
              </span>
              <span className="hidden sm:inline text-slate-600">•</span>
              <span className="flex items-center gap-1.5 text-sky-300">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                BKT Investment, Trading & Technology JSC
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
              <button
                onClick={() => scrollTo("simulator")}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all active:scale-95 cursor-pointer"
              >
                <span>{t.hero.viewProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Download CV Button */}
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Nguyen_Quang_Hai_Flutter_Developer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-sky-500/40 text-sky-300 hover:text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer shadow-sm hover:border-sky-400"
              >
                <FileDown className="w-4 h-4 text-sky-400" />
                <span>{t.nav.downloadCv} (PDF)</span>
              </a>

              <button
                onClick={() => scrollTo("contact")}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer hover:border-sky-500/50 shadow-sm"
              >
                <Mail className="w-4 h-4 text-sky-400" />
                <span>{t.hero.contactMe}</span>
              </button>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-sky-400 transition-all hover:border-sky-500/50"
                title="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full pt-6 border-t border-slate-800/80">
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 backdrop-blur-sm"
                >
                  <div className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 font-mono">
                    {stat.value}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {language === "vi" ? stat.label : stat.labelEn}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Badges & Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <FloatingTechBadges />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
