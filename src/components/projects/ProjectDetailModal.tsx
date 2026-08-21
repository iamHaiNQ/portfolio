"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Project } from "@/data/portfolioData";
import { GithubIcon } from "@/components/common/Icons";
import {
  X,
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  Cpu,
  Database,
  Smartphone,
  Globe,
  Zap,
} from "lucide-react";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { language, t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl shadow-black/80 overflow-y-auto z-10 p-6 sm:p-8"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Badge & Title */}
          <div className="space-y-3 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 border border-sky-500/30 text-sky-400">
                {language === "vi" ? project.badge : project.badgeEn}
              </span>
              <span className="text-xs text-slate-400 font-mono">{project.period}</span>
              <span className="text-xs text-emerald-400 font-mono">
                • {language === "vi" ? project.role : project.roleEn}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {language === "vi" ? project.title : project.titleEn}
            </h3>

            <p className="text-sm text-sky-300 font-medium">
              {language === "vi" ? project.tagline : project.taglineEn}
            </p>
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="grid grid-cols-3 gap-3 mb-6">
              {project.metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center"
                >
                  <span className="text-[11px] text-slate-400 block mb-0.5">
                    {language === "vi" ? m.label : m.labelEn}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-sky-400 font-mono">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Full Description */}
          <div className="space-y-2 mb-6">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
              {language === "vi" ? "Mô tả dự án" : "Project Overview"}
            </span>
            <p className="text-sm text-slate-300 leading-relaxed font-light">
              {language === "vi" ? project.description : project.descriptionEn}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-3 mb-6">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
              {t.projects.keyHighlights}
            </span>
            <div className="space-y-2.5">
              {project.keyFeatures.map((f, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{language === "vi" ? f.title : f.titleEn}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pl-6">
                    {language === "vi" ? f.desc : f.descEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Highlights */}
          {project.architectureHighlights.length > 0 && (
            <div className="space-y-3 mb-6">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                {t.projects.architectureDesc}
              </span>
              <div className="space-y-2.5">
                {project.architectureHighlights.map((arch, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-sky-950/20 border border-sky-800/40 space-y-1"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-sky-300">
                      <Layers className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>{language === "vi" ? arch.title : arch.titleEn}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed pl-6">
                      {language === "vi" ? arch.desc : arch.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Tech Stack Breakdown */}
          <div className="space-y-3 mb-6">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
              {t.projects.techUsed}
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.techStack.mobile && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-[11px] font-bold text-sky-400 mb-1.5 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5" /> Mobile Core
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.mobile.map((item, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.packages && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-[11px] font-bold text-indigo-400 mb-1.5 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Flutter Packages
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.packages.map((item, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.frontend && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-[11px] font-bold text-emerald-400 mb-1.5 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5" /> Frontend
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.frontend.map((item, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.techStack.backend && (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                  <div className="text-[11px] font-bold text-amber-400 mb-1.5 flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5" /> Backend & APIs
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.backend.map((item, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Links (GitHub, Demo) */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <div className="flex items-center gap-3">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold transition"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>{t.projects.viewSource}</span>
                </a>
              )}
              {project.liveDemo && (
                <a
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition cursor-pointer"
            >
              {t.projects.close}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
