"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { Smartphone, Globe, Server, Wrench, Sparkles, CheckCircle2, Star, Zap } from "lucide-react";

export default function SkillsMatrix() {
  const { language, t } = useLanguage();

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Smartphone":
        return Smartphone;
      case "Globe":
        return Globe;
      case "Server":
        return Server;
      default:
        return Wrench;
    }
  };

  const getCategoryColor = (iconName: string) => {
    switch (iconName) {
      case "Smartphone":
        return {
          gradient: "from-sky-500/20 to-blue-600/20",
          border: "border-sky-500/30",
          text: "text-sky-400",
          badge: "bg-sky-500/10 text-sky-300 border-sky-500/30",
        };
      case "Globe":
        return {
          gradient: "from-emerald-500/20 to-teal-600/20",
          border: "border-emerald-500/30",
          text: "text-emerald-400",
          badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30",
        };
      case "Server":
        return {
          gradient: "from-indigo-500/20 to-purple-600/20",
          border: "border-indigo-500/30",
          text: "text-indigo-400",
          badge: "bg-indigo-500/10 text-indigo-300 border-indigo-500/30",
        };
      default:
        return {
          gradient: "from-amber-500/20 to-orange-600/20",
          border: "border-amber-500/30",
          text: "text-amber-400",
          badge: "bg-amber-500/10 text-amber-300 border-amber-500/30",
        };
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-slate-950/80 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.skills.sectionBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.skills.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon = getCategoryIcon(cat.icon);
            const style = getCategoryColor(cat.icon);

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-3xl bg-slate-900/70 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-xl hover:border-slate-700 transition"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
                  <div className="flex items-center gap-3.5">
                    <div className={`p-3 rounded-2xl bg-gradient-to-tr ${style.gradient} border ${style.border} ${style.text}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {language === "vi" ? cat.name : cat.nameEn}
                      </h3>
                      <span className="text-xs text-slate-400 font-mono">
                        {cat.skills.length} {language === "vi" ? "công nghệ & công cụ" : "technologies & tools"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {cat.skills.map((skill, sIdx) => {
                    return (
                      <div
                        key={sIdx}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all ${skill.highlight
                          ? "bg-slate-950/90 border-sky-500/30 hover:border-sky-400/60 shadow-sm shadow-sky-500/5"
                          : "bg-slate-950/50 border-slate-800/80 hover:border-slate-700"
                          }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 ${skill.highlight ? "text-sky-400" : "text-slate-500"
                              }`}
                          />
                          <span className="text-xs font-semibold text-slate-200">
                            {skill.name}
                          </span>
                        </div>

                        {skill.highlight && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-sky-500/10 border border-sky-500/30 text-sky-300 font-bold">
                            Core
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
