"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS, Project } from "@/data/portfolioData";
import { GithubIcon } from "@/components/common/Icons";
import {
  FolderGit2,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Smartphone,
  Globe,
  Layers,
  Cpu,
} from "lucide-react";

interface ProjectsGridProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsGrid({ onSelectProject }: ProjectsGridProps) {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "mobile" | "fullstack" | "opensource">("all");

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    if (filter === "mobile") return p.category === "mobile";
    if (filter === "fullstack") return p.category === "fullstack";
    if (filter === "opensource") return p.id === "air-pollution" || p.category === "opensource";
    return true;
  });

  const filterTabs = [
    { key: "all", label: t.projects.filterAll },
    { key: "mobile", label: t.projects.filterMobile },
    { key: "fullstack", label: t.projects.filterFullstack },
    { key: "opensource", label: t.projects.filterOpensource },
  ] as const;

  return (
    <section id="projects" className="relative py-24 bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>{t.projects.sectionBadge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.projects.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filter === tab.key
                  ? "bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm shadow-sky-500/10"
                  : "bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800 hover:bg-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col justify-between rounded-3xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/40 p-6 backdrop-blur-xl shadow-xl shadow-black/20 hover:shadow-sky-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Top Section */}
                <div className="space-y-4">
                  {/* Badge & Period */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-sky-500/10 border border-sky-500/30 text-sky-400">
                      {language === "vi" ? project.badge : project.badgeEn}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">{project.period}</span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{project.mockupTheme.appIcon}</span>
                      <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                        {language === "vi" ? project.title : project.titleEn}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-light">
                      {language === "vi" ? project.tagline : project.taglineEn}
                    </p>
                  </div>

                  {/* Highlights Pill */}
                  <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1.5">
                    <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                      <span>{language === "vi" ? project.role : project.roleEn}</span>
                    </div>
                    {project.metrics && project.metrics.length > 0 && (
                      <div className="text-xs font-mono font-bold text-sky-300">
                        {project.metrics[0].value}
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-slate-800/70 border border-slate-700/50 text-[10px] font-mono text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[10px] text-slate-500 self-center font-mono">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Action Section */}
                <div className="pt-6 mt-6 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="flex items-center gap-1.5 text-xs font-bold text-sky-400 hover:text-sky-300 transition cursor-pointer"
                  >
                    <span>{t.projects.viewArchitecture}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
                        title="GitHub Repo"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
