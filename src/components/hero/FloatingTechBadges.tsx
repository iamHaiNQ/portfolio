"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Zap, Database, Smartphone, Globe, Cpu, Server, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface BadgeProps {
  name: string;
  sub: string;
  icon: React.ElementType;
  color: string;
  delay: number;
  className?: string;
}

const techItems: BadgeProps[] = [
  {
    name: "Flutter 3.38",
    sub: "iOS & Android",
    icon: Smartphone,
    color: "from-sky-500/20 to-blue-600/20 border-sky-500/40 text-sky-300",
    delay: 0,
    className: "top-2 -left-6 md:-left-10",
  },
  {
    name: "Riverpod & BLoC",
    sub: "Clean Architecture",
    icon: Layers,
    color: "from-indigo-500/20 to-purple-600/20 border-indigo-500/40 text-indigo-300",
    delay: 0.3,
    className: "-bottom-4 -left-4 md:-left-8",
  },
  {
    name: "Next.js & React",
    sub: "App Router Fullstack",
    icon: Globe,
    color: "from-emerald-500/20 to-teal-600/20 border-emerald-500/40 text-emerald-300",
    delay: 0.6,
    className: "top-6 -right-6 md:-right-10",
  },
  {
    name: "MySQL & REST APIs",
    sub: "High Performance",
    icon: Database,
    color: "from-amber-500/20 to-orange-600/20 border-amber-500/40 text-amber-300",
    delay: 0.9,
    className: "-bottom-6 -right-4 md:-right-6",
  },
];

export default function FloatingTechBadges() {
  return (
    <div className="relative w-72 h-72 sm:w-96 sm:h-96 mx-auto flex items-center justify-center">
      {/* Central Glowing Core Avatar with User's Real Photo */}
      <motion.div
        animate={{
          scale: [1, 1.03, 1],
          boxShadow: [
            "0 0 45px rgba(14, 165, 233, 0.3)",
            "0 0 75px rgba(99, 102, 241, 0.45)",
            "0 0 45px rgba(14, 165, 233, 0.3)",
          ],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-cyan-400 p-1.5 z-10 shadow-2xl"
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-950 border-2 border-slate-900 flex items-center justify-center">
          <img
            src={PERSONAL_INFO.avatarUrl}
            alt={PERSONAL_INFO.name}
            className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
          />
          
          {/* Subtle Bottom Vignette Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

          {/* Mini Name Badge at Bottom of Avatar */}
          <div className="absolute bottom-3 inset-x-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full border border-sky-500/30 text-center">
            <span className="text-[11px] font-bold text-white tracking-wide">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[9px] text-sky-400 font-mono block">
              Flutter Specialist
            </span>
          </div>
        </div>

        {/* Outer Rotating Glowing Ring */}
        <div className="absolute -inset-2 border border-sky-500/20 rounded-full animate-spin [animation-duration:35s]" />
        <div className="absolute -inset-4 border border-dashed border-indigo-500/20 rounded-full animate-spin [animation-duration:50s] [animation-direction:reverse]" />
      </motion.div>

      {/* Floating Badges */}
      {techItems.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: item.delay, duration: 0.6 }}
            className={`absolute ${item.className} z-20`}
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
              className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-900/90 backdrop-blur-xl border ${item.color} shadow-xl shadow-black/50 hover:scale-105 transition-transform cursor-pointer`}
            >
              <div className="p-1.5 rounded-xl bg-slate-800/80 border border-slate-700/50">
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white leading-tight">{item.name}</span>
                <span className="text-[10px] text-slate-400 font-mono leading-tight">{item.sub}</span>
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
