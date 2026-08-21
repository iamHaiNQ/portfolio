"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { EDUCATION, HOBBIES } from "@/data/portfolioData";
import { GraduationCap, Award, Trophy, Star, Sparkles, Heart } from "lucide-react";

export default function AwardsSection() {
  const { language, t } = useLanguage();

  return (
    <section id="education" className="relative py-24 bg-slate-950/70 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t.education.sectionBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.education.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.education.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Education Card (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-6"
          >
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 border border-amber-500/30 text-amber-400">
                {EDUCATION.period}
              </span>
              <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-400 font-bold">
                GPA {EDUCATION.gpa}
              </div>
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                {language === "vi" ? EDUCATION.degree : EDUCATION.degreeEn}
              </h3>
              <p className="text-sm font-semibold text-sky-400">
                {language === "vi" ? EDUCATION.school : EDUCATION.schoolEn}
              </p>
            </div>

            {/* Honors & Awards */}
            <div className="space-y-3 pt-4 border-t border-slate-800">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4" />
                <span>{t.education.honorsLabel}</span>
              </span>
              <div className="space-y-2.5">
                {(language === "vi" ? EDUCATION.honors : EDUCATION.honorsEn).map(
                  (honor, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center gap-3 text-xs sm:text-sm text-slate-200"
                    >
                      <Star className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{honor}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Hobbies & Philosophy (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-xl space-y-6"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-semibold">
                <Heart className="w-3.5 h-3.5" />
                <span>{t.education.hobbiesTitle}</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                {language === "vi" ? "Đam mê & Phong cách sống" : "Passions & Work Balance"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
                {language === "vi"
                  ? "Luôn duy trì năng lượng tích cực thông qua thể thao và không ngừng trau dồi kiến thức về công nghệ di động tiên tiến."
                  : "Maintaining positive energy through sports and continually researching cutting-edge mobile technologies."}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {HOBBIES.map((hobby, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center gap-4 hover:border-slate-700 transition"
                >
                  <span className="text-2xl">{hobby.icon}</span>
                  <div>
                    <span className="text-sm font-bold text-white block">
                      {language === "vi" ? hobby.name : hobby.nameEn}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">
                      {idx === 0
                        ? "Phản xạ nhanh, dẻo dai"
                        : idx === 1
                        ? "Tinh thần đồng đội, kiên trì"
                        : "Flutter, AI, Mobile Architecture"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
