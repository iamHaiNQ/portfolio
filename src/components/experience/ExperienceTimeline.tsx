"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { EXPERIENCES } from "@/data/portfolioData";
import { Briefcase, Calendar, MapPin, CheckCircle, Sparkles, Trophy } from "lucide-react";

export default function ExperienceTimeline() {
  const { language, t } = useLanguage();

  return (
    <section id="experience" className="relative py-24 bg-slate-950/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{t.experience.sectionBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.experience.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 sm:ml-6 space-y-12 pl-6 sm:pl-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Glowing Node */}
              <div className="absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-sky-400 flex items-center justify-center shadow-lg shadow-sky-500/30">
                <div className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              </div>

              {/* Card Container */}
              <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-slate-700 transition">
                {/* Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 border border-sky-500/30 text-sky-400">
                    {language === "vi" ? exp.type : exp.typeEn}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    <span>{language === "vi" ? exp.period : exp.periodEn}</span>
                  </div>
                </div>

                {/* Role & Company */}
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                  {language === "vi" ? exp.role : exp.roleEn}
                </h3>
                <div className="text-sm font-semibold text-sky-400 mb-4 flex items-center gap-2">
                  <span>{language === "vi" ? exp.company : exp.companyEn}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-400 text-xs flex items-center gap-1 font-normal">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {language === "vi" ? exp.location : exp.locationEn}
                  </span>
                </div>

                {/* Bullet Points */}
                <div className="space-y-2.5 mb-6">
                  {(language === "vi" ? exp.description : exp.descriptionEn).map(
                    (point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        <CheckCircle className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    )
                  )}
                </div>

                {/* Key Achievements */}
                {exp.achievements.length > 0 && (
                  <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 mb-6">
                    <div className="text-xs font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{t.experience.achievementsLabel}</span>
                    </div>
                    <div className="space-y-1">
                      {(language === "vi" ? exp.achievements : exp.achievementsEn).map(
                        (ach, aIdx) => (
                          <div key={aIdx} className="text-xs text-slate-300 flex items-start gap-2">
                            <span className="text-amber-400">•</span>
                            <span>{ach}</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}

                {/* Tech Pills */}
                <div className="space-y-2 pt-4 border-t border-slate-800">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    {t.experience.techLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.techUsed.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 text-sky-300 text-xs font-mono border border-slate-700/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
