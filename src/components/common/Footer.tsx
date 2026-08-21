"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { GithubIcon } from "@/components/common/Icons";
import { ArrowUp, Mail, Phone, Heart } from "lucide-react";

export default function Footer() {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-900">
          {/* Brand & Summary (6 cols) */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 p-[1.5px]">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center font-mono font-bold text-sky-400 text-sm">
                  HQ
                </div>
              </div>
              <span className="text-base font-bold text-white tracking-wide">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed font-light">
              {language === "vi"
                ? "Lập trình viên Flutter & Kỹ sư Phần mềm chuyên sâu về các ứng dụng di động giáo dục, giải pháp doanh nghiệp và hệ thống fullstack hiện đại."
                : "Flutter Developer & Software Engineer specializing in cross-platform mobile ecosystems, educational platforms, and modern fullstack systems."}
            </p>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block font-mono">
              {t.footer.quickNav}
            </span>
            <div className="flex flex-col space-y-2 text-xs text-slate-400">
              <a href="#about" className="hover:text-sky-400 transition">
                {t.nav.about}
              </a>
              <a href="#simulator" className="hover:text-sky-400 transition">
                {t.nav.simulator}
              </a>
              <a href="#projects" className="hover:text-sky-400 transition">
                {t.nav.projects}
              </a>
              <a href="#skills" className="hover:text-sky-400 transition">
                {t.nav.skills}
              </a>
              <a href="#experience" className="hover:text-sky-400 transition">
                {t.nav.experience}
              </a>
              <a href="#contact" className="hover:text-sky-400 transition">
                {t.nav.contact}
              </a>
            </div>
          </div>

          {/* Connect Channels (3 cols) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block font-mono">
              Channels
            </span>
            <div className="flex flex-col space-y-2 text-xs text-slate-400">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-sky-400 transition font-mono"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>github.com/{PERSONAL_INFO.githubUsername}</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 hover:text-sky-400 transition font-mono"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="flex items-center gap-2 hover:text-sky-400 transition font-mono"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. {t.footer.rights}
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-sky-300 transition cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
