"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { PERSONAL_INFO } from "@/data/portfolioData";
import {
  Smartphone,
  FolderGit2,
  Code2,
  Briefcase,
  GraduationCap,
  Mail,
  Languages,
  Menu,
  X,
  FileDown,
  Terminal,
} from "lucide-react";

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ["about", "simulator", "projects", "skills", "experience", "education", "contact"];
      const current = sections.find((sec) => {
        const el = document.getElementById(sec);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { id: "about", label: t.nav.about, icon: Terminal },
    { id: "simulator", label: t.nav.simulator, icon: Smartphone },
    { id: "projects", label: t.nav.projects, icon: FolderGit2 },
    { id: "skills", label: t.nav.skills, icon: Code2 },
    { id: "experience", label: t.nav.experience, icon: Briefcase },
    { id: "education", label: t.nav.education, icon: GraduationCap },
    { id: "contact", label: t.nav.contact, icon: Mail },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-lg shadow-black/30"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo with User's Real Avatar Photo */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("about");
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="relative w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-sky-400 via-indigo-500 to-cyan-400 shadow-md shadow-sky-500/20 group-hover:shadow-sky-400/40 transition-all">
            <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900 border border-slate-950">
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            {/* Online Status Pulse */}
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-950 animate-pulse" />
          </div>

          <div className="flex flex-col">
            <span className="text-sm font-bold text-white tracking-wide flex items-center gap-1.5">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-xs text-sky-400 font-mono">
              Flutter Developer
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/70 p-1.5 rounded-full border border-slate-800/80 backdrop-blur-md">
          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-sky-500/20 to-indigo-500/20 text-sky-300 border border-sky-500/30 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-sky-400" : "text-slate-500"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action buttons: Lang Switch & Download CV */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            title={language === "vi" ? "Switch to English" : "Chuyển sang Tiếng Việt"}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/80 border border-slate-700/80 text-slate-300 hover:text-white hover:border-sky-500/50 transition-all hover:bg-slate-800/60 cursor-pointer shadow-sm"
          >
            <Languages className="w-3.5 h-3.5 text-sky-400" />
            <span className="font-mono uppercase">{language === "vi" ? "VN 🇻🇳" : "EN 🇬🇧"}</span>
          </button>

          {/* Download CV CTA */}
          <a
            href={PERSONAL_INFO.cvUrl}
            download="Nguyen_Quang_Hai_Flutter_Developer_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 text-white hover:from-sky-400 hover:to-indigo-500 shadow-md shadow-sky-500/25 transition-all hover:shadow-sky-500/40 cursor-pointer active:scale-95"
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{t.nav.downloadCv}</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleLanguage}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-sky-400 text-xs font-mono"
          >
            {language === "vi" ? "🇻🇳" : "🇬🇧"}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-800 backdrop-blur-2xl px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-left transition-all ${
                    isActive
                      ? "bg-sky-500/15 text-sky-300 border border-sky-500/30"
                      : "text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  <Icon className="w-4 h-4 text-sky-400" />
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 mt-2 border-t border-slate-800/80 flex gap-2">
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Nguyen_Quang_Hai_Flutter_Developer_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 text-white text-xs font-semibold"
              >
                <FileDown className="w-4 h-4" />
                {t.nav.downloadCv}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
