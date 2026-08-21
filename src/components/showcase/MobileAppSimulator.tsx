"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS, Project } from "@/data/portfolioData";
import {
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  CheckCircle2,
  BarChart3,
  QrCode,
  FileText,
  Wind,
  ShieldCheck,
  Zap,
  ArrowRight,
  Layers,
  ChevronRight,
  RefreshCw,
  Award,
  Search,
  BookOpen,
  Gamepad2,
  User,
  CreditCard,
  Bell,
  Check,
  MapPin,
  Flame,
  Star,
  Lock,
  Compass,
  Bookmark,
  ZoomIn,
  ZoomOut,
  Camera,
  Activity,
  SlidersHorizontal,
  Home,
  CheckCircle,
  Clock,
  TrendingUp,
  AlertTriangle,
  Heart,
  Calendar,
  Share2,
} from "lucide-react";

export default function MobileAppSimulator({
  onSelectProject,
}: {
  onSelectProject?: (project: Project) => void;
}) {
  const { language, t } = useLanguage();
  const mobileProjects = PROJECTS.filter((p) => p.category === "mobile");

  const [selectedAppId, setSelectedAppId] = useState<string>("smartkids-mobile");
  
  // SmartKids App States
  const [smartKidsAge, setSmartKidsAge] = useState<"3-4" | "4-5" | "5-6">("4-5");
  const [smartKidsTab, setSmartKidsTab] = useState<"home" | "lessons" | "quiz" | "payment">("home");
  const [smartKidsTopic, setSmartKidsTopic] = useState<string>("animals");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedQuizAnswer, setSelectedQuizAnswer] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(240);
  const [parentalAnswer, setParentalAnswer] = useState("");
  const [parentalVerified, setParentalVerified] = useState(false);

  // TVMN App States
  const [tvmnTab, setTvmnTab] = useState<"search" | "borrow" | "pdf" | "scan">("search");
  const [tvmnSearchQuery, setTvmnSearchQuery] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<string | null>(null);
  const [pdfZoom, setPdfZoom] = useState(100);
  const [pdfBookmarked, setPdfBookmarked] = useState(false);

  // Air Quality App States
  const [selectedCity, setSelectedCity] = useState<"hanoi" | "hcm" | "danang">("hanoi");
  const [airTab, setAirTab] = useState<"gauge" | "matrix" | "forecast" | "advice">("gauge");

  const activeApp = mobileProjects.find((p) => p.id === selectedAppId) || mobileProjects[0];

  const handleSelectApp = (id: string) => {
    setSelectedAppId(id);
    setIsPlayingAudio(false);
    setSelectedQuizAnswer(null);
    setParentalVerified(false);
    setParentalAnswer("");
  };

  // City AQI Data
  const cityData = {
    hanoi: {
      name: "Hà Nội",
      district: "Bắc Từ Liêm",
      coords: "21.0537° N, 105.7725° E",
      aqi: 142,
      status: "Kém (Nhạy cảm)",
      color: "from-amber-500 to-orange-600",
      textColor: "text-amber-400",
      bgBadge: "bg-amber-500/20 border-amber-500/40 text-amber-300",
      pm25: "58.4",
      pm10: "89.1",
      co: "1.2",
      no2: "32.4",
      o3: "45.0",
      so2: "14.2",
      temp: "29°C",
      humidity: "74%",
      advice: "Nên đeo khẩu trang N95 khi ra ngoài. Hạn chế mở cửa sổ vào giờ cao điểm từ 7h - 9h sáng.",
    },
    hcm: {
      name: "TP. Hồ Chí Minh",
      district: "Quận 1",
      coords: "10.7769° N, 106.7009° E",
      aqi: 82,
      status: "Trung bình (Vừa phải)",
      color: "from-yellow-500 to-amber-500",
      textColor: "text-yellow-400",
      bgBadge: "bg-yellow-500/20 border-yellow-500/40 text-yellow-300",
      pm25: "28.1",
      pm10: "48.6",
      co: "0.8",
      no2: "22.1",
      o3: "38.5",
      so2: "8.5",
      temp: "32°C",
      humidity: "68%",
      advice: "Chất lượng không khí ở mức chấp nhận được. Nhóm người nhạy cảm nên chú ý khi vận động mạnh.",
    },
    danang: {
      name: "Đà Nẵng",
      district: "Hải Châu",
      coords: "16.0544° N, 108.2022° E",
      aqi: 38,
      status: "Tốt (Lý tưởng)",
      color: "from-emerald-500 to-teal-600",
      textColor: "text-emerald-400",
      bgBadge: "bg-emerald-500/20 border-emerald-500/40 text-emerald-300",
      pm25: "9.2",
      pm10: "18.4",
      co: "0.3",
      no2: "12.0",
      o3: "24.0",
      so2: "4.1",
      temp: "28°C",
      humidity: "62%",
      advice: "Chất lượng không khí trong lành! Rất thích hợp cho các hoạt động thể thao ngoài trời và dạo biển.",
    },
  };

  const currentCity = cityData[selectedCity];

  // TVMN Online Resources List
  const tvmnResources = [
    {
      title: "Giáo án Khám phá Thế giới Động vật (4-5 tuổi)",
      type: "PDF Giáo án",
      views: "1,420",
      author: "Cô Nguyễn Thu Hà",
      badge: "Mầm non Chuẩn",
    },
    {
      title: "Video Bài giảng: Âm nhạc Vui nhộn - Chú ếch con",
      type: "Video MP4",
      views: "2,890",
      author: "Tổ Âm Nhạc BKT",
      badge: "Đa phương tiện",
    },
    {
      title: "Bộ tranh tương tác: Phương tiện giao thông đường bộ",
      type: "Hình ảnh HD",
      views: "980",
      author: "Tổ Tạo Hình BKT",
      badge: "Trực quan",
    },
    {
      title: "Giáo án Phát triển Kỹ năng sống & Tự phục vụ",
      type: "PDF Giáo án",
      views: "1,150",
      author: "Cô Trần Thùy Linh",
      badge: "Kỹ năng",
    },
  ];

  const filteredTvmn = tvmnResources.filter((r) =>
    r.title.toLowerCase().includes(tvmnSearchQuery.toLowerCase())
  );

  return (
    <section id="simulator" className="relative py-24 bg-slate-950/70 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mô phỏng Giao diện Thực tế</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            {t.simulator.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === "vi"
              ? "Trải nghiệm mô phỏng chi tiết 100% chuẩn UI/UX, logic nghiệp vụ và kiến trúc từ các dự án Mobile Flutter thực tế của Nguyễn Quang Hải."
              : "100% authentic interactive UI/UX simulation reflecting real production Flutter codebases built by Nguyễn Quang Hải."}
          </p>
        </div>

        {/* App Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {mobileProjects.map((app) => {
            const isSelected = app.id === selectedAppId;
            return (
              <button
                key={app.id}
                onClick={() => handleSelectApp(app.id)}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-xl shadow-sky-500/25 scale-105 border border-sky-400/50"
                    : "bg-slate-900/90 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800"
                }`}
              >
                <span className="text-base">{app.mockupTheme.appIcon}</span>
                <span>{language === "vi" ? app.title : app.titleEn}</span>
                {app.featured && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/20 text-white font-mono">
                    FLUTTER
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Phone Frame (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-[310px] sm:w-[330px] h-[640px] sm:h-[660px] bg-slate-950 rounded-[48px] p-3 shadow-2xl shadow-sky-500/10 border-4 border-slate-800 ring-1 ring-slate-700/60 flex flex-col justify-between overflow-hidden">
              
              {/* Dynamic Island Notch */}
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-slate-900 rounded-full z-30 flex items-center justify-between px-3 border border-slate-800 shadow-inner">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-950 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-sky-400 animate-pulse" />
                </div>
                <div className="w-3 h-3 rounded-full bg-slate-950 border border-slate-700/80" />
              </div>

              {/* Status Bar */}
              <div className="h-6 w-full pt-1 px-5 flex items-center justify-between text-[11px] text-slate-400 font-mono z-20">
                <span>9:41</span>
                <div className="flex items-center gap-1.5">
                  <span>5G</span>
                  <div className="w-4 h-2 rounded-sm border border-slate-400 p-[1px] flex items-center">
                    <div className="w-2.5 h-full bg-emerald-400 rounded-xs" />
                  </div>
                </div>
              </div>

              {/* Screen Viewport */}
              <div className="relative flex-1 bg-slate-900 rounded-[34px] overflow-hidden flex flex-col z-10 border border-slate-800/80">
                
                {/* 1. APP: BKT SmartKids Mobile (Exact Flutter Riverpod UI) */}
                {activeApp.id === "smartkids-mobile" && (
                  <div className="flex-1 flex flex-col h-full bg-[#f8fafc] text-slate-800">
                    {/* Flutter App Custom Header */}
                    <div className="px-3.5 pt-3 pb-2.5 bg-gradient-to-r from-[#3454E6] to-[#1E67D4] text-white flex items-center justify-between shadow-md">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full overflow-hidden bg-white/20 p-0.5 border border-white/40 shadow">
                          <img
                            src="/assets/projects/smartkids/con_gau.png"
                            alt="Mascot"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="text-xs font-bold leading-tight flex items-center gap-1">
                            Bé Gia Bảo
                            <span className="text-[9px] px-1 rounded bg-amber-400 text-slate-950 font-black">PRO</span>
                          </div>
                          <div className="text-[10px] text-sky-200">Trường Mầm Non Hoa Sen</div>
                        </div>
                      </div>

                      {/* Stars & Streak */}
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center gap-1 bg-black/25 px-2 py-0.5 rounded-full text-[10px] font-bold text-amber-300">
                          ⭐ {quizScore}
                        </div>
                        <div className="flex items-center gap-1 bg-black/25 px-1.5 py-0.5 rounded-full text-[10px] font-bold text-orange-300">
                          🔥 5
                        </div>
                      </div>
                    </div>

                    {/* Main Screen Content */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-3">
                      {/* Tab 1: Trang chủ (Home) */}
                      {smartKidsTab === "home" && (
                        <div className="space-y-3 animate-in fade-in">
                          {/* Age Group Selector (Matches Riverpod Theme) */}
                          <div className="p-2 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-1">
                            <span className="text-[10px] font-bold text-slate-500 px-1 uppercase tracking-wider block">
                              Độ tuổi mầm non:
                            </span>
                            <div className="grid grid-cols-3 gap-1.5">
                              {(["3-4", "4-5", "5-6"] as const).map((age) => (
                                <button
                                  key={age}
                                  onClick={() => setSmartKidsAge(age)}
                                  className={`py-1.5 rounded-xl font-bold text-[10px] transition cursor-pointer ${
                                    smartKidsAge === age
                                      ? "bg-[#3454E6] text-white shadow-sm"
                                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                  }`}
                                >
                                  {age} tuổi
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* SmartKids Actual Banner Card */}
                          <div className="relative p-3.5 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600 text-white shadow-md overflow-hidden space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 font-bold backdrop-blur-xs">
                                Tuần 12 • Kỳ 2
                              </span>
                              <span className="text-[10px] font-mono text-sky-100">Riverpod 3.x</span>
                            </div>
                            <div className="text-xs font-extrabold pr-10 leading-tight">
                              Chủ đề: Khám phá Thế giới Động vật
                            </div>
                            <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full w-3/4 rounded-full" />
                            </div>
                            <div className="flex justify-between items-center text-[10px] text-sky-100">
                              <span>Bài 8 / 10</span>
                              <span className="font-bold text-white">80% Hoàn thành</span>
                            </div>
                          </div>

                          {/* Topic List Cards */}
                          <div className="space-y-2">
                            <span className="text-[11px] font-bold text-slate-700 block">
                              📚 Lộ trình bài học ({smartKidsAge} tuổi):
                            </span>
                            <div className="grid grid-cols-2 gap-2">
                              {[
                                { id: "animals", title: "Thế giới Động vật", icon: "🦁", lessons: "16 bài", color: "bg-amber-50 border-amber-200 text-amber-900" },
                                { id: "family", title: "Gia đình & Bản thân", icon: "🏡", lessons: "12 bài", color: "bg-pink-50 border-pink-200 text-pink-900" },
                                { id: "school", title: "Trường Mầm non", icon: "🏫", lessons: "14 bài", color: "bg-blue-50 border-blue-200 text-blue-900" },
                                { id: "traffic", title: "Giao thông bé yêu", icon: "🚗", lessons: "10 bài", color: "bg-emerald-50 border-emerald-200 text-emerald-900" },
                              ].map((item) => (
                                <div
                                  key={item.id}
                                  onClick={() => {
                                    setSmartKidsTopic(item.id);
                                    setSmartKidsTab("quiz");
                                  }}
                                  className={`p-2.5 rounded-2xl border ${item.color} shadow-xs hover:shadow-md transition cursor-pointer flex flex-col justify-between h-20`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-white/80 text-slate-700">
                                      {item.lessons}
                                    </span>
                                  </div>
                                  <div className="text-[11px] font-bold truncate">{item.title}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Teaching Progress & Weekly FL Chart */}
                          <div className="p-3 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-2">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-slate-700">Biểu đồ kết quả tuần (FL Chart)</span>
                              <span className="text-[10px] text-emerald-600 font-bold">94% Đạt chuẩn</span>
                            </div>
                            <div className="h-14 flex items-end justify-between gap-1.5 pt-1 px-1">
                              {[50, 70, 95, 80, 90, 85, 100].map((val, idx) => (
                                <div key={idx} className="flex-1 flex flex-col items-center gap-0.5">
                                  <div
                                    style={{ height: `${val}%` }}
                                    className="w-full bg-[#3454E6] rounded-t-sm"
                                  />
                                  <span className="text-[8px] text-slate-400">T{idx + 2}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tab 2: Bài học (Lessons) */}
                      {smartKidsTab === "lessons" && (
                        <div className="space-y-2.5 animate-in fade-in">
                          <span className="text-[11px] font-bold text-slate-800 block">
                            Danh sách bài học chủ đề: Thế giới Động vật
                          </span>
                          <div className="space-y-1.5">
                            {[
                              { num: "01", title: "Nhận biết các loài thú nuôi (Chó, Mèo, Gà)", done: true, stars: 3 },
                              { num: "02", title: "Khám phá chúa sơn lâm Sư Tử & Hổ", done: true, stars: 3 },
                              { num: "03", title: "Luyện phát âm tiếng Anh: Animal Friends", done: false, active: true },
                              { num: "04", title: "Tô màu & Đố vui nhận dạng bóng con vật", done: false },
                            ].map((l, i) => (
                              <div
                                key={i}
                                onClick={() => setSmartKidsTab("quiz")}
                                className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                                  l.active
                                    ? "bg-sky-50 border-sky-400 shadow-sm"
                                    : "bg-white border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold ${
                                    l.done ? "bg-emerald-500 text-white" : l.active ? "bg-sky-500 text-white" : "bg-slate-200 text-slate-600"
                                  }`}>
                                    {l.done ? "✓" : l.num}
                                  </div>
                                  <div className="text-[11px] font-bold text-slate-800 line-clamp-1 max-w-[170px]">
                                    {l.title}
                                  </div>
                                </div>
                                <div className="text-[10px] font-bold text-[#3454E6]">
                                  {l.done ? "⭐⭐⭐" : l.active ? "Học ngay →" : "Khóa 🔒"}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tab 3: Trò chơi Quiz & TTS (Game) */}
                      {smartKidsTab === "quiz" && (
                        <div className="space-y-3 animate-in fade-in">
                          <div className="p-3 bg-white rounded-2xl border border-sky-300 shadow-sm space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-sky-600 font-bold uppercase tracking-wide">
                                Flutter TTS Audio Narration
                              </span>
                              <button
                                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                                className={`px-2 py-1 rounded-lg text-[10px] flex items-center gap-1 font-bold transition cursor-pointer ${
                                  isPlayingAudio
                                    ? "bg-amber-400 text-slate-900 animate-pulse"
                                    : "bg-sky-100 text-sky-700 hover:bg-sky-200"
                                }`}
                              >
                                {isPlayingAudio ? (
                                  <>
                                    <Volume2 className="w-3 h-3" /> Đang phát âm...
                                  </>
                                ) : (
                                  <>
                                    <Play className="w-3 h-3" /> Nghe câu hỏi
                                  </>
                                )}
                              </button>
                            </div>
                            <p className="text-xs font-extrabold text-slate-800">
                              "Đâu là con sư tử sống trong rừng xanh? (Lion)"
                            </p>
                          </div>

                          {/* Quiz Choices */}
                          <div className="space-y-2">
                            {[
                              { label: "🦁 Con Sư Tử (Lion)", correct: true },
                              { label: "🐘 Con Voi (Elephant)", correct: false },
                              { label: "🐒 Con Khỉ (Monkey)", correct: false },
                            ].map((choice, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  setSelectedQuizAnswer(idx);
                                  if (choice.correct) {
                                    setQuizScore((prev) => prev + 10);
                                  }
                                }}
                                className={`w-full p-3 rounded-2xl text-left text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                                  selectedQuizAnswer === idx
                                    ? choice.correct
                                      ? "bg-emerald-100 border-2 border-emerald-500 text-emerald-900"
                                      : "bg-rose-100 border-2 border-rose-500 text-rose-900"
                                    : "bg-white hover:bg-slate-50 border border-slate-200 text-slate-700"
                                }`}
                              >
                                <span>{choice.label}</span>
                                {selectedQuizAnswer === idx && choice.correct && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                )}
                              </button>
                            ))}
                          </div>

                          {selectedQuizAnswer === 0 && (
                            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] text-center font-bold animate-in fade-in space-y-1">
                              <div>🎉 Bé trả lời chính xác! +10 ⭐ sao thưởng!</div>
                              <div className="text-[10px] text-emerald-600 font-normal">
                                Hệ thống lưu tiến độ tức thì qua SQLite Caching & WebSockets
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Tab 4: Parental Gate & Thanh toán (Payment) */}
                      {smartKidsTab === "payment" && (
                        <div className="space-y-3 animate-in fade-in text-slate-700">
                          {!parentalVerified ? (
                            <div className="p-3.5 bg-white rounded-2xl border border-amber-300 space-y-2 text-center shadow-xs">
                              <div className="w-9 h-9 rounded-full bg-amber-100 text-amber-700 mx-auto flex items-center justify-center">
                                <Lock className="w-5 h-5" />
                              </div>
                              <div className="text-xs font-bold text-slate-900">
                                Parental Gate (Bảo vệ phụ huynh)
                              </div>
                              <p className="text-[10px] text-slate-600">
                                Hãy giải phép tính sau để mở khóa: <br />
                                <span className="font-bold text-amber-700 text-xs">7 + 8 = ?</span>
                              </p>
                              <div className="flex gap-2 justify-center">
                                <input
                                  type="text"
                                  placeholder="Đáp án"
                                  value={parentalAnswer}
                                  onChange={(e) => setParentalAnswer(e.target.value)}
                                  className="w-20 px-2 py-1 rounded-lg bg-slate-50 border border-slate-300 text-center font-bold text-xs text-slate-800"
                                />
                                <button
                                  onClick={() => {
                                    if (parentalAnswer.trim() === "15") {
                                      setParentalVerified(true);
                                    }
                                  }}
                                  className="px-3 py-1 rounded-lg bg-[#3454E6] text-white font-bold text-[11px] cursor-pointer"
                                >
                                  Mở khóa
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2 animate-in fade-in">
                              <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-900 to-purple-900 text-white space-y-1.5 shadow-md">
                                <div className="flex justify-between items-center">
                                  <span className="text-xs font-bold">Gói Học Thông Minh 1 Năm</span>
                                  <span className="text-xs font-black text-amber-300 font-mono">499,000 đ</span>
                                </div>
                                <p className="text-[10px] text-indigo-200">
                                  Mở khóa toàn bộ 300+ bài học, game quiz và video tương tác.
                                </p>
                              </div>

                              <div className="p-3 bg-white rounded-xl border border-slate-200 text-center space-y-2 shadow-xs">
                                <span className="text-[10px] text-slate-700 font-bold block">
                                  Cổng thanh toán tự động VietQR / PayOS
                                </span>
                                <div className="w-24 h-24 mx-auto bg-slate-50 rounded-xl p-1 flex items-center justify-center border border-slate-200">
                                  <QrCode className="w-20 h-20 text-slate-900" />
                                </div>
                                <span className="text-[9px] text-emerald-600 font-mono block font-bold">
                                  ✓ Hỗ trợ DeepLink trở về App sau khi thanh toán
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Bottom Navigation Bar (Persistent Nav Bar) */}
                    <div className="h-12 bg-white border-t border-slate-200 px-3 flex items-center justify-around">
                      {[
                        { id: "home", label: "Trang chủ", icon: Home },
                        { id: "lessons", label: "Bài học", icon: BookOpen },
                        { id: "quiz", label: "Quiz TTS", icon: Gamepad2 },
                        { id: "payment", label: "Gói học", icon: CreditCard },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setSmartKidsTab(tab.id as any)}
                          className={`flex flex-col items-center gap-0.5 text-[9px] font-bold transition cursor-pointer ${
                            smartKidsTab === tab.id
                              ? "text-[#3454E6]"
                              : "text-slate-400 hover:text-slate-600"
                          }`}
                        >
                          <tab.icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. APP: Thư Viện Mầm Non 2.0 (Exact Flutter BLoC UI) */}
                {activeApp.id === "tvmn-mobile" && (
                  <div className="flex-1 flex flex-col h-full bg-[#f4f7f6] text-slate-800">
                    {/* TVMN App Header */}
                    <div className="px-3.5 pt-3 pb-2.5 bg-gradient-to-r from-[#00897B] to-[#004D40] text-white flex items-center justify-between shadow-md">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-sm shadow">
                          📚
                        </div>
                        <div>
                          <div className="text-xs font-bold leading-tight">Thư Viện Mầm Non 2.0</div>
                          <div className="text-[10px] text-teal-100 font-mono">BKT Education Platform</div>
                        </div>
                      </div>
                      <span className="text-[9px] bg-black/20 px-2 py-0.5 rounded-full font-mono text-teal-200">
                        10k+ Tư liệu
                      </span>
                    </div>

                    {/* Content Viewport */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-3">
                      {/* Tab 1: Tra cứu tài nguyên số */}
                      {tvmnTab === "search" && (
                        <div className="space-y-2.5 animate-in fade-in">
                          {/* Search bar */}
                          <div className="relative">
                            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                            <input
                              type="text"
                              value={tvmnSearchQuery}
                              onChange={(e) => setTvmnSearchQuery(e.target.value)}
                              placeholder="Tìm giáo án, video, tranh ảnh..."
                              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white border border-slate-300 text-[11px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#00897B] shadow-xs"
                            />
                          </div>

                          {/* Quick Filter Categories */}
                          <div className="flex gap-1.5 overflow-x-auto pb-1 text-[10px]">
                            {["Tất cả", "PDF Giáo án", "Video MP4", "Tranh HD"].map((c, i) => (
                              <span key={i} className={`px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${
                                i === 0 ? "bg-[#00897B] text-white" : "bg-white border border-slate-200 text-slate-600"
                              }`}>
                                {c}
                              </span>
                            ))}
                          </div>

                          {/* Resource Cards */}
                          <div className="space-y-2">
                            {filteredTvmn.map((item, idx) => (
                              <div
                                key={idx}
                                className="p-2.5 rounded-xl bg-white border border-slate-200 hover:border-teal-500 transition space-y-1 shadow-xs"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 font-bold border border-teal-200">
                                    {item.type}
                                  </span>
                                  <span className="text-[9px] text-slate-400">👁 {item.views} lượt đọc</span>
                                </div>
                                <div className="text-[11px] font-bold text-slate-800 line-clamp-1">
                                  {item.title}
                                </div>
                                <div className="flex justify-between items-center pt-1 text-[9px] text-slate-500">
                                  <span>Tác giả: {item.author}</span>
                                  <button
                                    onClick={() => setTvmnTab("pdf")}
                                    className="text-[#00897B] hover:underline font-bold cursor-pointer"
                                  >
                                    Đọc ngay →
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tab 2: Thư viện vật lý & Quản lý mượn trả */}
                      {tvmnTab === "borrow" && (
                        <div className="space-y-2.5 animate-in fade-in">
                          <div className="grid grid-cols-2 gap-2 text-center">
                            <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                              <span className="text-[10px] text-slate-500 block">Sách trong kho</span>
                              <span className="text-sm font-bold text-[#00897B] font-mono">3,450 cuốn</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                              <span className="text-[10px] text-slate-500 block">Đang cho mượn</span>
                              <span className="text-sm font-bold text-amber-600 font-mono">185 cuốn</span>
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-2 shadow-xs">
                            <span className="text-[11px] font-bold text-slate-800 block">
                              📋 Danh sách mượn trả gần đây:
                            </span>
                            <div className="space-y-1.5 text-[10px]">
                              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                                <div>
                                  <div className="font-bold text-slate-800">Lớp Chồi 1 • Cô Mai</div>
                                  <div className="text-slate-500 text-[9px]">Sách: Bé Làm Quen Với Toán</div>
                                </div>
                                <span className="text-amber-600 font-bold self-center">Hạn: 25/08</span>
                              </div>
                              <div className="p-2 rounded-lg bg-slate-50 border border-slate-200 flex justify-between">
                                <div>
                                  <div className="font-bold text-slate-800">Lớp Lá 2 • Cô Hương</div>
                                  <div className="text-slate-500 text-[9px]">Sách: Kể Chuyện Cho Trẻ Mầm Non</div>
                                </div>
                                <span className="text-emerald-600 font-bold self-center">Đã trả</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tab 3: Syncfusion PDF Viewer */}
                      {tvmnTab === "pdf" && (
                        <div className="space-y-2 animate-in fade-in">
                          <div className="p-2 bg-white rounded-xl border border-slate-200 flex justify-between items-center text-[10px] shadow-xs">
                            <span className="font-bold text-slate-800">Giao_An_Mam_Non_2026.pdf</span>
                            <div className="flex items-center gap-1.5 text-teal-700 font-bold font-mono">
                              <span>12/36 trang</span>
                              <button 
                                onClick={() => setPdfBookmarked(!pdfBookmarked)} 
                                className={`p-1 rounded cursor-pointer ${pdfBookmarked ? "text-amber-500" : "text-slate-400"}`}
                              >
                                <Bookmark className="w-3.5 h-3.5 fill-current" />
                              </button>
                              <button 
                                onClick={() => setPdfZoom((prev) => (prev === 100 ? 125 : 100))} 
                                className="p-1 hover:bg-slate-100 rounded cursor-pointer"
                              >
                                <ZoomIn className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                          
                          {/* PDF Rendering Canvas Mockup */}
                          <div className="h-44 bg-white rounded-2xl border border-slate-300 p-3 flex flex-col justify-center items-center text-center space-y-1 shadow-xs">
                            <FileText className="w-9 h-9 text-[#00897B]" />
                            <span className="text-xs font-bold text-slate-900">Syncfusion PDF Engine</span>
                            <p className="text-[10px] text-slate-500 max-w-[200px] leading-tight">
                              Trình xem PDF tương tác tốc độ cao, hỗ trợ đánh dấu trang và chú thích giảng dạy.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Tab 4: QR Scanner Modal */}
                      {tvmnTab === "scan" && (
                        <div className="space-y-3 text-center animate-in fade-in">
                          <div className="w-28 h-28 mx-auto rounded-2xl border-2 border-dashed border-[#00897B] flex items-center justify-center bg-teal-50 relative overflow-hidden">
                            <QrCode className="w-16 h-16 text-[#00897B]" />
                            {isScanning && (
                              <div className="absolute inset-x-0 top-0 h-1 bg-[#00897B] shadow-lg shadow-teal-500 animate-bounce" />
                            )}
                          </div>
                          <button
                            onClick={() => {
                              setIsScanning(true);
                              setTimeout(() => {
                                setIsScanning(false);
                                setScannedResult("BKT-LIB-2026-0894");
                              }, 1000);
                            }}
                            className="w-full py-2 rounded-xl bg-[#00897B] hover:bg-[#004D40] text-white text-xs font-bold transition shadow cursor-pointer"
                          >
                            {isScanning ? "Đang quét mã camera..." : "Quét thẻ bạn đọc / sách"}
                          </button>
                          {scannedResult && (
                            <div className="p-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] font-bold">
                              ✓ Đã xác thực thẻ: {scannedResult} (Thành công)
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* TVMN Bottom Nav */}
                    <div className="h-12 bg-white border-t border-slate-200 px-3 flex items-center justify-around">
                      {[
                        { id: "search", label: "Tài nguyên", icon: Search },
                        { id: "borrow", label: "Mượn trả", icon: BookOpen },
                        { id: "pdf", label: "Đọc PDF", icon: FileText },
                        { id: "scan", label: "Quét QR", icon: QrCode },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setTvmnTab(tab.id as any)}
                          className={`flex flex-col items-center gap-0.5 text-[9px] font-bold transition cursor-pointer ${
                            tvmnTab === tab.id
                              ? "text-[#00897B]"
                              : "text-slate-400 hover:text-slate-600"
                          }`}
                        >
                          <tab.icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. APP: Air Quality Monitoring & Alert (Exact Flutter & Firebase UI) */}
                {activeApp.id === "air-pollution" && (
                  <div className="flex-1 flex flex-col h-full bg-[#081320] text-white">
                    {/* Header */}
                    <div className="px-3.5 pt-3 pb-2.5 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 flex items-center justify-between shadow-md">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center text-sm shadow">
                          🍃
                        </div>
                        <div>
                          <div className="text-xs font-bold leading-tight">Air Quality Guard</div>
                          <div className="text-[10px] text-cyan-200 font-mono">Flutter & Firebase</div>
                        </div>
                      </div>
                      <span className="text-[9px] bg-black/30 px-2 py-0.5 rounded-full font-mono text-cyan-300">
                        GPS Live
                      </span>
                    </div>

                    {/* City Selector Tabs */}
                    <div className="grid grid-cols-3 bg-slate-950/80 border-b border-slate-800 p-1">
                      {[
                        { id: "hanoi", label: "Hà Nội" },
                        { id: "hcm", label: "TP.HCM" },
                        { id: "danang", label: "Đà Nẵng" },
                      ].map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setSelectedCity(c.id as any)}
                          className={`py-1 rounded-lg text-[10px] font-bold transition cursor-pointer ${
                            selectedCity === c.id
                              ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                              : "text-slate-400 hover:text-slate-200"
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs">
                      {/* Tab 1: Live AQI Gauge */}
                      {airTab === "gauge" && (
                        <div className="space-y-3 animate-in fade-in">
                          <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${currentCity.color}/20 border border-cyan-500/40 text-center space-y-1`}>
                            <div className="flex items-center justify-center gap-1 text-[10px] text-slate-300 font-mono">
                              <MapPin className="w-3 h-3 text-cyan-400" />
                              <span>{currentCity.name} • {currentCity.district}</span>
                            </div>
                            <div className={`text-4xl font-black font-mono ${currentCity.textColor}`}>
                              {currentCity.aqi}
                            </div>
                            <div className="text-[10px] font-bold text-slate-200">
                              {currentCity.status}
                            </div>
                            <div className="flex justify-center gap-3 text-[9px] text-slate-400 pt-1 font-mono">
                              <span>Nhiệt độ: {currentCity.temp}</span>
                              <span>Độ ẩm: {currentCity.humidity}</span>
                            </div>
                          </div>

                          {/* Quick Pollutant Summary */}
                          <div className="grid grid-cols-3 gap-2 text-center">
                            <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                              <span className="text-[9px] text-slate-400 block">PM2.5</span>
                              <span className="text-[11px] font-bold text-sky-400 font-mono">{currentCity.pm25} µg</span>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                              <span className="text-[9px] text-slate-400 block">PM10</span>
                              <span className="text-[11px] font-bold text-cyan-400 font-mono">{currentCity.pm10} µg</span>
                            </div>
                            <div className="p-2 rounded-xl bg-slate-800 border border-slate-700">
                              <span className="text-[9px] text-slate-400 block">CO</span>
                              <span className="text-[11px] font-bold text-amber-400 font-mono">{currentCity.co} mg</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Tab 2: Full Pollutant Matrix */}
                      {airTab === "matrix" && (
                        <div className="space-y-2 animate-in fade-in">
                          <span className="text-[11px] font-bold text-slate-300 block">
                            Chỉ số các chất gây ô nhiễm ({currentCity.name}):
                          </span>
                          <div className="space-y-1.5">
                            {[
                              { label: "Bụi mịn PM2.5", val: currentCity.pm25 + " µg/m³", level: "Vượt ngưỡng", color: "text-amber-400" },
                              { label: "Bụi thô PM10", val: currentCity.pm10 + " µg/m³", level: "Trung bình", color: "text-yellow-400" },
                              { label: "Khí CO", val: currentCity.co + " mg/m³", level: "An toàn", color: "text-emerald-400" },
                              { label: "Khí NO2", val: currentCity.no2 + " µg/m³", level: "An toàn", color: "text-emerald-400" },
                              { label: "Khí O3 (Ozone)", val: currentCity.o3 + " µg/m³", level: "An toàn", color: "text-emerald-400" },
                            ].map((p, idx) => (
                              <div key={idx} className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 flex justify-between items-center text-[10px]">
                                <span className="font-semibold text-slate-200">{p.label}</span>
                                <div className="flex items-center gap-2 font-mono">
                                  <span className="text-white font-bold">{p.val}</span>
                                  <span className={`text-[9px] font-bold ${p.color}`}>({p.level})</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tab 3: 24h Hourly Trend Graph */}
                      {airTab === "forecast" && (
                        <div className="p-3 bg-slate-800/90 rounded-2xl border border-slate-700 space-y-2 animate-in fade-in">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="font-bold text-slate-200">Biến động AQI 24 Giờ qua (FL Chart)</span>
                            <span className="text-amber-400 font-mono font-bold">Cao nhất: 165</span>
                          </div>
                          <div className="h-20 flex items-end justify-between gap-1.5 pt-2 px-1">
                            {[90, 110, 142, 165, 130, 95, 80, 105].map((val, idx) => (
                              <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                                <div
                                  style={{ height: `${(val / 180) * 100}%` }}
                                  className="w-full bg-gradient-to-t from-cyan-600 to-amber-500 rounded-t-sm"
                                />
                                <span className="text-[8px] text-slate-400 font-mono">{idx * 3}h</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tab 4: Health Advice Box */}
                      {airTab === "advice" && (
                        <div className="space-y-2 animate-in fade-in">
                          <div className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-1.5">
                            <div className="flex items-center gap-1.5 text-[11px] font-bold text-cyan-300">
                              <ShieldCheck className="w-4 h-4" />
                              <span>Khuyến nghị sức khỏe chi tiết:</span>
                            </div>
                            <p className="text-[10px] text-slate-300 leading-relaxed">
                              {currentCity.advice}
                            </p>
                          </div>
                          <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 text-[10px] text-slate-400">
                            💡 Firebase Cloud Messaging sẽ tự động gửi thông báo đẩy khi chỉ số AQI vượt ngưỡng 150.
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Air Quality Bottom Nav */}
                    <div className="h-12 bg-slate-950 border-t border-slate-800 px-3 flex items-center justify-around">
                      {[
                        { id: "gauge", label: "Hiện tại", icon: Activity },
                        { id: "matrix", label: "Chất khí", icon: Layers },
                        { id: "forecast", label: "Dự báo", icon: BarChart3 },
                        { id: "advice", label: "Y tế", icon: ShieldCheck },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => setAirTab(tab.id as any)}
                          className={`flex flex-col items-center gap-0.5 text-[9px] font-bold transition cursor-pointer ${
                            airTab === tab.id
                              ? "text-cyan-400"
                              : "text-slate-500 hover:text-slate-300"
                          }`}
                        >
                          <tab.icon className="w-4 h-4" />
                          <span>{tab.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Home Indicator */}
              <div className="h-4 w-full flex items-center justify-center pt-1">
                <div className="w-32 h-1 bg-slate-600 rounded-full" />
              </div>
            </div>

            {/* Hint */}
            <span className="text-[11px] text-slate-500 font-mono mt-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              Mô phỏng tương tác UI/UX thời gian thực
            </span>
          </div>

          {/* Architecture & Feature Breakdown (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-500/10 border border-sky-500/30 text-sky-400">
                  {language === "vi" ? activeApp.badge : activeApp.badgeEn}
                </span>
                <span className="text-xs font-mono text-slate-400">{activeApp.period}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {language === "vi" ? activeApp.title : activeApp.titleEn}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                {language === "vi" ? activeApp.description : activeApp.descriptionEn}
              </p>
            </div>

            {/* Metrics Chips */}
            {activeApp.metrics && (
              <div className="grid grid-cols-3 gap-3">
                {activeApp.metrics.map((m, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center"
                  >
                    <span className="text-[11px] text-slate-400 block mb-0.5">
                      {language === "vi" ? m.label : m.labelEn}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-sky-300 font-mono">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Key Features List */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                {t.projects.keyHighlights}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeApp.keyFeatures.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-1 hover:border-slate-700 transition"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <Zap className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>{language === "vi" ? feat.title : feat.titleEn}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {language === "vi" ? feat.desc : feat.descEn}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                {t.simulator.activeTech}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeApp.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-sky-300 text-xs font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Detail Button */}
            {onSelectProject && (
              <div className="pt-2">
                <button
                  onClick={() => onSelectProject(activeApp)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold shadow transition cursor-pointer"
                >
                  <span>{t.simulator.viewDetails}</span>
                  <ChevronRight className="w-4 h-4 text-sky-400" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
