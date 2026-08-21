export interface Project {
  id: string;
  title: string;
  titleEn: string;
  category: "mobile" | "fullstack" | "opensource";
  badge: string;
  badgeEn: string;
  tagline: string;
  taglineEn: string;
  description: string;
  descriptionEn: string;
  role: string;
  roleEn: string;
  period: string;
  featured: boolean;
  github?: string;
  liveDemo?: string;
  tags: string[];
  techStack: {
    mobile?: string[];
    frontend?: string[];
    backend?: string[];
    database?: string[];
    devops?: string[];
    packages?: string[];
  };
  metrics?: { label: string; labelEn: string; value: string }[];
  keyFeatures: {
    title: string;
    titleEn: string;
    desc: string;
    descEn: string;
  }[];
  architectureHighlights: {
    title: string;
    titleEn: string;
    desc: string;
    descEn: string;
  }[];
  mockupTheme: {
    primaryColor: string;
    accentColor: string;
    gradient: string;
    appIcon: string;
  };
  videoDemoUrl?: string;
  mockupScreens: {
    id: string;
    title: string;
    titleEn: string;
    subtitle: string;
    subtitleEn: string;
    type: "dashboard" | "interactive_lesson" | "analytics" | "catalog" | "scanner" | "air_quality";
    data?: Record<string, unknown>;
  }[];
}

export interface Experience {
  id: string;
  role: string;
  roleEn: string;
  company: string;
  companyEn: string;
  period: string;
  periodEn: string;
  location: string;
  locationEn: string;
  type: string;
  typeEn: string;
  description: string[];
  descriptionEn: string[];
  techUsed: string[];
  achievements: string[];
  achievementsEn: string[];
}

export interface Education {
  id: string;
  degree: string;
  degreeEn: string;
  school: string;
  schoolEn: string;
  period: string;
  gpa: string;
  honors: string[];
  honorsEn: string[];
}

export interface SkillCategory {
  name: string;
  nameEn: string;
  icon: string;
  skills: {
    name: string;
    level: "Advanced" | "Proficient" | "Familiar";
    highlight?: boolean;
    icon?: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Nguyễn Quang Hải",
  role: "Flutter Developer",
  roleEn: "Flutter Developer & Mobile Specialist",
  subRole: "Mobile Application Engineer | Fullstack Next.js Developer",
  subRoleEn: "Mobile Application Engineer | Fullstack Next.js Developer",
  email: "iamhai.dev@gmail.com",
  phone: "0862726819",
  location: "Bắc Từ Liêm, Hà Nội, Việt Nam",
  locationEn: "Bac Tu Liem, Hanoi, Vietnam",
  github: "https://github.com/iamHaiNQ",
  githubUsername: "iamHaiNQ",
  avatarUrl: "/assets/avatar.png",
  cvUrl: "/Nguyen_Quang_Hai_CV.pdf",
  availableForHire: true,
  summaryVi:
    "Lập trình viên Flutter với kinh nghiệm thực tế phát triển và bảo trì các ứng dụng giáo dục & doanh nghiệp đa nền tảng (iOS & Android). Thành thạo Riverpod, Bloc, Clean Architecture, tối ưu hiệu năng, tích hợp RESTful APIs, WebSockets và xử lý dữ liệu realtime/offline. Đồng thời có nền tảng vững chắc về Backend (Node.js, Next.js API Routes, MySQL, Docker) và tư duy làm việc Agile/Scrum.",
  summaryEn:
    "Flutter Developer with hands-on experience developing and maintaining educational & enterprise mobile applications (iOS & Android). Skilled in Riverpod, Bloc, Clean Architecture, performance optimization, RESTful APIs, WebSockets, and real-time/offline data synchronization. Possesses solid backend foundations with Node.js, Next.js API Routes, MySQL, Docker, and Agile teamwork.",
  stats: [
    { label: "Năm kinh nghiệm", labelEn: "Years Exp", value: "2+" },
    { label: "Dự án hoàn thành", labelEn: "Completed Projects", value: "6+" },
    { label: "Công nghệ chuyên sâu", labelEn: "Tech Mastered", value: "15+" },
    { label: "Tỉ lệ hoàn thành", labelEn: "Code Quality", value: "100%" },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: "smartkids-mobile",
    title: "BKT SmartKids Mobile App",
    titleEn: "BKT SmartKids Mobile App",
    category: "mobile",
    videoDemoUrl: "/assets/videos/smartkids_demo.mp4",
    badge: "Dự án Tiêu biểu • Sản xuất",
    badgeEn: "Flagship Project • Production",
    tagline: "Nền tảng học tập thông minh, tương tác âm thanh & trò chơi hóa cho trẻ em",
    taglineEn: "Smart Interactive Learning Platform with Gamified Quizzes & TTS for Children",
    description:
      "Ứng dụng học tập thông minh đa nền tảng (iOS & Android) phục vụ hàng nghìn học sinh, phụ huynh và giáo viên mầm non & tiểu học. Tích hợp tương tác âm thanh (TTS, audio players), câu hỏi trắc nghiệm sinh động, đồ thị tiến độ thời gian thực và đồng bộ dữ liệu ngoại tuyến.",
    descriptionEn:
      "A cross-platform educational application (iOS & Android) serving students, parents, and preschool educators. Features interactive audio narration (TTS), gamified quizzes, real-time progress charts, and offline SQLite synchronization.",
    role: "Lead Mobile Developer (Flutter)",
    roleEn: "Lead Mobile Developer (Flutter)",
    period: "2025 - 2026",
    featured: true,
    tags: ["Flutter", "Riverpod", "Clean Architecture", "WebSockets", "Dio Retry", "SQLite", "FL Chart", "Deep Link"],
    techStack: {
      mobile: ["Flutter 3.38.x", "Dart 3.10.x", "Riverpod 3.x", "GoRouter", "Freezed", "JsonSerializable"],
      packages: [
        "dio 5.8 (Smart Retry)",
        "retrofit 4.4",
        "web_socket_channel",
        "flutter_tts 4.2",
        "audioplayers 6.1",
        "fl_chart 1.1",
        "sqflite 2.4",
        "flutter_secure_storage",
        "app_links (Deep Linking)",
        "flutter_local_notifications",
      ],
      backend: ["Next.js API Routes", "Node.js", "WebSockets"],
      database: ["MySQL", "SQLite (Offline Cache)"],
      devops: ["FVM", "Android Keystore", "Xcode CocoaPods", "Docker"],
    },
    metrics: [
      { label: "Nền tảng hỗ trợ", labelEn: "Platforms", value: "iOS & Android" },
      { label: "State Management", labelEn: "State Management", value: "Riverpod + Clean Arch" },
      { label: "Tốc độ tải bài học", labelEn: "Lesson Load Time", value: "< 300ms (Cached)" },
    ],
    keyFeatures: [
      {
        title: "Bài học & Trò chơi tương tác đa phương tiện",
        titleEn: "Multimedia Interactive Lessons & Quizzes",
        desc: "Xây dựng hệ thống học tập tích hợp Text-to-Speech (TTS), hiệu ứng âm thanh phong phú, carousel hình ảnh và hoạt hình sinh động giúp trẻ học mà chơi.",
        descEn: "Engineered gamified learning modules with Text-to-Speech narration, rich audio players, carousel sliders, and engaging animations.",
      },
      {
        title: "Đồng bộ thời gian thực qua WebSockets",
        titleEn: "Real-time Synchronization via WebSockets",
        desc: "Thông báo tức thời kết quả học tập, thông báo từ giáo viên và trạng thái lớp học đến phụ huynh qua WebSockets & Local Notifications.",
        descEn: "Instant notifications for lesson progress, teacher announcements, and class activity feeds via WebSockets and local push notifications.",
      },
      {
        title: "Bộ đệm ngoại tuyến SQLite & Bảo mật nâng cao",
        titleEn: "Offline SQLite Caching & Secure Storage",
        desc: "Lưu trữ nội dung bài học cục bộ giúp học sinh học tập mượt mà ngay cả khi mất kết nối mạng. Mã hóa token và dữ liệu nhạy cảm bằng Secure Storage.",
        descEn: "Local caching of curriculum data with SQLite for offline access, with encrypted credential storage via Flutter Secure Storage.",
      },
      {
        title: "Tích hợp Deep Link & Cổng thanh toán",
        titleEn: "Deep Linking & Payment Return Flow",
        desc: "Xử lý luồng thanh toán khóa học tự động chuyển hướng về ứng dụng thông qua App Links / Deep Links.",
        descEn: "Implemented App Links/Deep Links for seamless return flows from payment gateways into specific courses.",
      },
    ],
    architectureHighlights: [
      {
        title: "Clean Architecture (Data - Domain - Presentation)",
        titleEn: "Clean Architecture Structure",
        desc: "Tách bạch rõ ràng giữa Data Sources (Retrofit/Dio/SQLite), Repositories, Use Cases và Riverpod Providers.",
        descEn: "Clear separation between Data Sources, Repositories, Use Cases, and UI Controllers powered by Riverpod.",
      },
      {
        title: "Smart Network Resilience",
        titleEn: "Smart Network Resilience",
        desc: "Dio Smart Retry với Exponential Backoff tự động khôi phục kết nối mạng yếu mà không gián đoạn trải nghiệm người dùng.",
        descEn: "Dio Smart Retry with exponential backoff for graceful recovery on unstable network connections.",
      },
    ],
    mockupTheme: {
      primaryColor: "#0284c7",
      accentColor: "#f59e0b",
      gradient: "from-sky-500 via-indigo-500 to-purple-600",
      appIcon: "🧒",
    },
    mockupScreens: [
      {
        id: "screen-1",
        title: "Trang chủ & Lộ trình học",
        titleEn: "Dashboard & Learning Path",
        subtitle: "Giao diện bài học trực quan cho bé",
        subtitleEn: "Visual learning roadmaps for kids",
        type: "dashboard",
        data: {
          coins: 240,
          stars: 18,
          currentLevel: "Level 3: Phép toán vui nhộn",
          streak: 5,
        },
      },
      {
        id: "screen-2",
        title: "Bài tập Quiz & Luyện phát âm",
        titleEn: "Interactive Quiz & Pronunciation",
        subtitle: "Hỏi đáp âm thanh & TTS sống động",
        subtitleEn: "Audio-driven quiz & speech testing",
        type: "interactive_lesson",
        data: {
          question: "Đâu là quả táo màu đỏ? (Listen & Pick)",
          audioPlaying: true,
          options: ["🍎 Quả Táo", "🍌 Quả Chuối", "🍇 Quả Nho"],
        },
      },
      {
        id: "screen-3",
        title: "Báo cáo tiến độ phụ huynh",
        titleEn: "Parent Analytics Report",
        subtitle: "Biểu đồ FL Chart trực quan",
        subtitleEn: "Visualized FL Chart progress curves",
        type: "analytics",
        data: {
          weeklyScore: 94,
          completedLessons: 14,
          studyTime: "4.5 giờ/tuần",
        },
      },
    ],
  },
  {
    id: "tvmn-mobile",
    title: "Thư Viện Mầm Non 2.0 Mobile",
    titleEn: "Early Childhood Digital Library 2.0 (TVMN)",
    category: "mobile",
    badge: "Giải pháp Doanh nghiệp • BKT",
    badgeEn: "Enterprise Solution • BKT",
    tagline: "Hệ thống thư viện số giáo dục mầm non, quản lý tài liệu, PDF & quét QR",
    taglineEn: "Comprehensive Digital Library Mobile App with PDF Viewer, DataGrid & QR Scanner",
    description:
      "Ứng dụng di động chuyên nghiệp dành cho cán bộ quản lý và giáo viên mầm non. Hỗ trợ tra cứu hàng nghìn giáo án, tài liệu chuẩn quốc gia, đọc PDF tương tác, phát video trực tuyến, quét mã QR/Barcode điểm danh và xuất nhập khẩu bảng biểu Excel tốc độ cao.",
    descriptionEn:
      "A specialized mobile platform for preschool educators and administrators. Features instant search across thousands of lesson plans, interactive PDF viewing, video streaming, QR/Barcode scanning for resource check-in, and fast Excel sync.",
    role: "Flutter Mobile Developer",
    roleEn: "Flutter Mobile Developer",
    period: "2025 - 2026",
    featured: true,
    tags: ["Flutter", "BLoC Pattern", "Syncfusion DataGrid", "Syncfusion PDF", "Mobile Scanner", "Excel Sync", "Secure Storage"],
    techStack: {
      mobile: ["Flutter 3.38.x", "Dart", "flutter_bloc 9.1", "Equatable", "Google Fonts"],
      packages: [
        "syncfusion_flutter_pdfviewer 32.1",
        "syncfusion_flutter_datagrid 32.1",
        "mobile_scanner 7.1",
        "qr_flutter 4.1",
        "excel 4.0",
        "dio 5.9",
        "video_player 2.10",
        "photo_view 0.15",
        "lottie 3.3",
      ],
      backend: ["RESTful APIs", "JWT Auth"],
      database: ["Secure Local Storage", "Encrypted Cache"],
      devops: ["FVM", "Android SDK API 36", "iOS Pods"],
    },
    metrics: [
      { label: "Quản lý tài liệu", labelEn: "Documents Indexed", value: "10,000+" },
      { label: "Hiệu năng DataGrid", labelEn: "DataGrid FPS", value: "60 FPS Mượt mà" },
      { label: "Tốc độ quét QR", labelEn: "QR Scan Speed", value: "< 100ms" },
    ],
    keyFeatures: [
      {
        title: "Trình đọc PDF & Xem tư liệu đa phương tiện cao cấp",
        titleEn: "Advanced PDF Reader & Media Viewer",
        desc: "Tích hợp Syncfusion PDF Viewer với tính năng bookmark, phóng to thu nhỏ chất lượng cao, cùng trình phát video và xem ảnh HD.",
        descEn: "Integrated Syncfusion PDF engine with bookmarking and annotations, coupled with high-def video streaming and photo galleries.",
      },
      {
        title: "Bảng dữ liệu DataGrid & Đồng bộ Excel hai chiều",
        titleEn: "High-Performance DataGrid & Two-Way Excel Sync",
        desc: "Hiển thị danh sách hồ sơ, học sinh và thiết bị qua DataGrid cuộn ngang dọc mượt mà. Xuất/nhập file Excel trực tiếp trên điện thoại.",
        descEn: "Smooth horizontal/vertical scrolling tables with direct Excel import/export capability natively on iOS and Android.",
      },
      {
        title: "Quét mã QR & Barcode thông minh",
        titleEn: "Instant QR & Barcode Asset Tracking",
        desc: "Sử dụng Mobile Scanner tối ưu hóa phần cứng camera để nhận diện nhanh thẻ học sinh, học liệu và thiết bị giảng dạy.",
        descEn: "Optimized camera-based QR/Barcode scanning for quick student check-in and inventory resource management.",
      },
    ],
    architectureHighlights: [
      {
        title: "Kiến trúc State Management với BLoC & Equatable",
        titleEn: "BLoC & Equatable Pattern",
        desc: "Quản lý trạng thái luồng dữ liệu độc lập, dễ viết unit test và cô lập logic nghiệp vụ khỏi giao diện UI.",
        descEn: "Predictable state transitions with BLoC, ensuring decoupled UI components and streamlined testing.",
      },
    ],
    mockupTheme: {
      primaryColor: "#059669",
      accentColor: "#10b981",
      gradient: "from-emerald-600 via-teal-600 to-cyan-700",
      appIcon: "📚",
    },
    mockupScreens: [
      {
        id: "screen-tvmn-1",
        title: "Kho tư liệu số & Giáo án",
        titleEn: "Digital Library & Lesson Plans",
        subtitle: "Tra cứu theo chủ đề & độ tuổi",
        subtitleEn: "Search by topics and age groups",
        type: "catalog",
        data: {
          categories: ["Giáo án 3-4 tuổi", "Video kể chuyện", "Tranh minh họa", "Bài hát mẫu giáo"],
          totalItems: "1,250 giáo án",
        },
      },
      {
        id: "screen-tvmn-2",
        title: "Trình đọc PDF & Tài liệu",
        titleEn: "Syncfusion PDF Reader",
        subtitle: "Đọc tài liệu chuẩn mầm non",
        subtitleEn: "Native PDF annotation & reading",
        type: "dashboard",
        data: {
          docTitle: "Giao_An_Mam_Non_Chu_De_The_Gioi_Dong_Vat.pdf",
          pageCount: "12 / 36 trang",
          zoom: "100%",
        },
      },
      {
        id: "screen-tvmn-3",
        title: "Quét mã QR điểm danh & Thiết bị",
        titleEn: "QR / Barcode Scanner",
        subtitle: "Quét nhanh với camera mobile",
        subtitleEn: "Rapid camera scanning module",
        type: "scanner",
        data: {
          scannedCode: "BKT-MAT-2026-0894",
          status: "Đã xác thực thành công",
        },
      },
    ],
  },
  {
    id: "air-pollution",
    title: "Air Quality Monitoring & Realtime Alert App",
    titleEn: "Air Quality Monitoring & Real-time Alert App",
    category: "mobile",
    badge: "IoT & Cloud Mobile • Open Source",
    badgeEn: "IoT & Cloud Mobile • Open Source",
    tagline: "Ứng dụng theo dõi chất lượng không khí & cảnh báo ô nhiễm theo thời gian thực",
    taglineEn: "Real-time AQI Monitoring, Environmental Analytics & Pollution Alerts",
    description:
      "Ứng dụng di động Flutter theo dõi chỉ số chất lượng không khí (AQI), nồng độ bụi mịn PM2.5, PM10 và các khí độc hại theo vị trí GPS thời gian thực. Cung cấp cảnh báo sức khỏe thông minh và biểu đồ xu hướng.",
    descriptionEn:
      "A Flutter mobile application tracking real-time Air Quality Index (AQI), PM2.5/PM10 concentrations, and environmental hazards based on GPS location. Delivers intelligent health recommendations and trend graphs.",
    role: "Mobile Developer & Author",
    roleEn: "Mobile Developer & Author",
    period: "2024 - 2025",
    featured: true,
    github: "https://github.com/iamHaiNQ/Air-Pollution",
    tags: ["Flutter", "Firebase Auth", "Cloud Firestore", "REST APIs", "Geolocator", "Push Notifications"],
    techStack: {
      mobile: ["Flutter", "Dart", "Provider / GetX", "Geolocator", "Google Maps"],
      backend: ["Firebase Cloud Messaging", "RESTful OpenAQ APIs"],
      database: ["Cloud Firestore", "Firebase Authentication"],
      devops: ["Git", "GitHub Actions"],
    },
    metrics: [
      { label: "Chỉ số đo", labelEn: "Air Metrics", value: "AQI, PM2.5, PM10, CO" },
      { label: "Cập nhật dữ liệu", labelEn: "Data Sync", value: "Realtime" },
      { label: "Định vị vị trí", labelEn: "GPS Tracking", value: "Tự động" },
    ],
    keyFeatures: [
      {
        title: "Đồng hồ đo chỉ số AQI trực quan",
        titleEn: "Visual AQI Gauge & Threat Indicators",
        desc: "Thiết kế đồng hồ đo AQI dạng Radial với màu sắc phân cấp mức độ nguy hại (Xanh, Vàng, Cam, Đỏ, Tím, Nâu).",
        descEn: "Designed dynamic radial AQI gauges color-coded by WHO hazard levels with instant health advice.",
      },
      {
        title: "Cảnh báo ô nhiễm & Khuyến nghị sức khỏe",
        titleEn: "Automated Pollution Alerts & Health Advice",
        desc: "Tự động kích hoạt thông báo đẩy khi mức độ ô nhiễm vượt ngưỡng an toàn cho người già, trẻ nhỏ và người tập thể thao ngoài trời.",
        descEn: "Automated push alerts triggered whenever pollution spikes above safe thresholds.",
      },
      {
        title: "Lưu trữ dữ liệu đám mây Firebase",
        titleEn: "Firebase Cloud Firestore & Authentication",
        desc: "Đăng nhập người dùng an toàn và lưu lịch sử đo ô nhiễm theo từng khu vực yêu thích trên Cloud Firestore.",
        descEn: "Secure user authentication and personalized monitoring zone storage on Cloud Firestore.",
      },
    ],
    architectureHighlights: [
      {
        title: "Tối ưu hóa gọi API & Pin thiết bị",
        titleEn: "Battery-friendly Location & API Polling",
        desc: "Áp dụng thuật toán Geofencing và cache thông minh để hạn chế tiêu hao pin khi lấy tọa độ GPS nền.",
        descEn: "Applied smart geofencing and caching algorithms to minimize background battery drain during location updates.",
      },
    ],
    mockupTheme: {
      primaryColor: "#06b6d4",
      accentColor: "#ef4444",
      gradient: "from-cyan-600 via-blue-600 to-indigo-800",
      appIcon: "🍃",
    },
    mockupScreens: [
      {
        id: "screen-aqi-1",
        title: "Chỉ số không khí hôm nay",
        titleEn: "Today's Air Quality Index",
        subtitle: "Hà Nội • Bắc Từ Liêm",
        subtitleEn: "Hanoi • Bac Tu Liem",
        type: "air_quality",
        data: {
          aqi: 142,
          status: "Kém (Không tốt cho nhóm nhạy cảm)",
          pm25: "58.4 µg/m³",
          pm10: "89.1 µg/m³",
          temp: "28°C",
          humidity: "72%",
        },
      },
      {
        id: "screen-aqi-2",
        title: "Dự báo 24h & Khuyến nghị",
        titleEn: "24h Forecast & Recommendations",
        subtitle: "Biểu đồ biến động chất lượng không khí",
        subtitleEn: "Fluctuation curve over 24 hours",
        type: "analytics",
        data: {
          advice: "Nên đeo khẩu trang N95 khi ra ngoài. Hạn chế chạy bộ buổi sáng.",
        },
      },
    ],
  },
  {
    id: "qms-system",
    title: "Software Quality Management & Evaluation System (QMS)",
    titleEn: "Software Quality Management & Evaluation System (QMS)",
    category: "fullstack",
    badge: "Hệ thống Quản trị • Web & Fullstack",
    badgeEn: "Enterprise Web App • Fullstack",
    tagline: "Hệ thống đánh giá chất lượng phần mềm, chấm điểm KPI & phân quyền RBAC đa cấp",
    taglineEn: "Web-based Quality Management System with KPI Tracking & Role-Based Access Control",
    description:
      "Hệ thống quản lý chất lượng phần mềm và đánh giá năng lực nhân sự toàn diện. Hỗ trợ quy trình đánh giá chéo giữa các vai trò (Admin, Test Manager, Tester, Developer, Auditor), theo dõi tiến độ sprint, thống kê lỗi phần mềm và xuất báo cáo tự động.",
    descriptionEn:
      "An enterprise web system for software quality assurance and employee performance evaluation. Features cross-role evaluation workflows (Admin, Test Manager, Tester, Developer, Auditor), bug metrics, and automated KPI scoring.",
    role: "Fullstack Developer",
    roleEn: "Fullstack Developer",
    period: "12/2025 - 03/2026",
    featured: true,
    github: "https://github.com/iamHaiNQ/qms",
    tags: ["Next.js", "TypeScript", "MySQL", "RESTful APIs", "Tailwind CSS", "JWT Auth", "RBAC"],
    techStack: {
      frontend: ["Next.js 15 (App Router)", "React", "TypeScript", "Tailwind CSS", "Lucide Icons"],
      backend: ["Next.js API Routes", "Node.js", "JWT Authentication", "Role-Based Middleware"],
      database: ["MySQL", "Prisma ORM", "Connection Pooling"],
      devops: ["Docker", "Git", "Postman"],
    },
    metrics: [
      { label: "Vai trò phân quyền", labelEn: "RBAC Roles", value: "5 Vai trò độc lập" },
      { label: "Báo cáo KPI tự động", labelEn: "Auto KPI Scoring", value: "100% Tự động" },
      { label: "Độ trễ API", labelEn: "API Response Time", value: "< 120ms" },
    ],
    keyFeatures: [
      {
        title: "Kiến trúc phân quyền RBAC chuyên sâu",
        titleEn: "Deep Role-Based Access Control (RBAC)",
        desc: "Thiết kế hệ thống phân quyền 5 cấp độ độc lập, kiểm soát quyền truy cập cả ở tầng Middleware bảo mật và Component UI navigation.",
        descEn: "Architected a multi-tier RBAC system securing both Next.js server middleware and client-side UI navigation.",
      },
      {
        title: "Công thức chấm điểm KPI linh hoạt",
        titleEn: "Flexible Evaluation & Scoring Engine",
        desc: "Cho phép tùy biến trọng số đánh giá theo từng vị trí (Developer, Tester, Manager) và tính toán điểm số tổng hợp tự động.",
        descEn: "Custom weighted formulas for evaluating developer code quality, testcase coverage, and management metrics.",
      },
      {
        title: "Tối ưu hóa truy vấn cơ sở dữ liệu MySQL",
        titleEn: "Optimized MySQL Database Schemas",
        desc: "Thiết kế lược đồ quan hệ chuẩn hóa cao, đánh index khóa phụ và tối ưu các câu truy vấn phức tạp để đảm bảo độ trễ cực thấp.",
        descEn: "Normalized relational schemas with compound indexes and query optimization for high-throughput concurrency.",
      },
    ],
    architectureHighlights: [
      {
        title: "Kiến trúc Next.js App Router & Server Actions",
        titleEn: "Next.js App Router Architecture",
        desc: "Tận dụng tối đa Server Components để giảm bundle size, tăng tốc độ tải trang và bảo mật các logic xử lý dữ liệu nhạy cảm.",
        descEn: "Leveraged React Server Components to minimize client bundle size and protect confidential evaluation rules.",
      },
    ],
    mockupTheme: {
      primaryColor: "#6366f1",
      accentColor: "#8b5cf6",
      gradient: "from-indigo-600 via-purple-600 to-pink-600",
      appIcon: "📊",
    },
    mockupScreens: [
      {
        id: "screen-qms-1",
        title: "Bảng điều khiển KPI & Đánh giá nhân sự",
        titleEn: "QMS KPI Dashboard & Staff Evaluation",
        subtitle: "Thống kê hiệu suất theo Sprint",
        subtitleEn: "Sprint velocity & testcase coverage",
        type: "dashboard",
        data: {
          evaluatedEmployees: 48,
          avgScore: "88.5 / 100",
          topRole: "Senior Flutter Dev",
        },
      },
    ],
  },
  {
    id: "smart-english",
    title: "Smart English & Interactive E-Learning Platform",
    titleEn: "Smart English & Interactive E-Learning Platform",
    category: "fullstack",
    badge: "AI & Nền tảng Học tập • BKT",
    badgeEn: "AI & Learning Ecosystem • BKT",
    tagline: "Hệ sinh thái học tiếng Anh tương tác tích hợp nhận diện giọng nói AI",
    taglineEn: "Interactive English Learning Platform with Real-time AI Speech Recognition",
    description:
      "Nền tảng học tiếng Anh hiện đại tích hợp bộ máy nhận diện giọng nói AI (Deepgram ASR), chấm điểm phát âm ngữ âm theo thời gian thực và đồng bộ dữ liệu học tập liên thông giữa Web và ứng dụng di động qua Telemetry Tracking SDK.",
    descriptionEn:
      "A modern English learning ecosystem with AI speech recognition (Deepgram ASR), real-time pronunciation scoring, and cross-platform telemetry tracking between web modules and mobile clients.",
    role: "Frontend & Hybrid Mobile Engineer",
    roleEn: "Frontend & Hybrid Mobile Engineer",
    period: "2025 - 2026",
    featured: false,
    tags: ["Next.js", "React", "Tailwind CSS", "Web Audio", "Deepgram ASR", "Telemetry SDK", "Turborepo"],
    techStack: {
      frontend: ["Next.js", "React", "Tailwind CSS", "Web Audio API"],
      backend: ["Deepgram ASR Service", "Node.js", "Iframe Tracking SDK"],
      database: ["MySQL", "Redis Cache"],
      devops: ["Turborepo", "Docker", "pnpm"],
    },
    metrics: [
      { label: "Độ chính xác AI", labelEn: "ASR Accuracy", value: "98% Phoneme Match" },
      { label: "Thời gian chấm điểm", labelEn: "Scoring Latency", value: "< 250ms" },
    ],
    keyFeatures: [
      {
        title: "Chấm điểm phát âm bằng AI tức thì",
        titleEn: "Instant AI Pronunciation Scoring",
        desc: "Thu âm giọng đọc của học sinh, phân tích âm tiết và trả về phản hồi chi tiết về độ chuẩn xác của từng từ.",
        descEn: "Real-time voice capture and phoneme breakdown to pinpoint mispronounced vowels and consonants.",
      },
      {
        title: "Bộ SDK Tracking sự kiện học tập hai chiều",
        titleEn: "Bi-directional Telemetry Tracking SDK",
        desc: "Xây dựng SDK phát và bắt sự kiện qua window message để đồng bộ điểm số game quiz nhúng vào mobile app.",
        descEn: "Created a custom telemetry SDK transmitting iframe score events into parent Flutter webview apps.",
      },
    ],
    architectureHighlights: [
      {
        title: "Monorepo với Turborepo & pnpm",
        titleEn: "Turborepo Monorepo Setup",
        desc: "Tổ chức mã nguồn module dùng chung giữa Web và Mobile WebView, tối ưu hóa thời gian build và tái sử dụng components.",
        descEn: "Shared TypeScript packages across web microfrontends and mobile webview containers.",
      },
    ],
    mockupTheme: {
      primaryColor: "#ec4899",
      accentColor: "#f43f5e",
      gradient: "from-pink-500 via-rose-500 to-amber-500",
      appIcon: "🎙️",
    },
    mockupScreens: [
      {
        id: "screen-eng-1",
        title: "Luyện phát âm AI & Bài tập ngữ âm",
        titleEn: "AI Speech Practice & Phonetics",
        subtitle: "Phản hồi phát âm tức thì",
        subtitleEn: "Instant phoneme evaluation",
        type: "dashboard",
        data: {
          phrase: "Welcome to BKT Smart English!",
          score: "96 / 100 Excellent",
        },
      },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "bkt-corp",
    role: "Flutter Developer - Backend Developer",
    roleEn: "Flutter Developer - Backend Developer",
    company: "BKT Investment, Trading and Technology JSC (Công ty CP Đầu tư Thương mại và Công nghệ BKT)",
    companyEn: "BKT Investment, Trading and Technology JSC",
    period: "03/2025 - 06/2026",
    periodEn: "03/2025 - 06/2026",
    location: "Hà Nội, Việt Nam",
    locationEn: "Hanoi, Vietnam",
    type: "Toàn thời gian (Full-time)",
    typeEn: "Full-time",
    description: [
      "Tham gia phát triển và vận hành hệ sinh thái giáo dục số quy mô lớn phục vụ hàng nghìn học sinh, giáo viên và phụ huynh.",
      "Lập trình và hoàn thiện các tính năng ứng dụng di động Flutter: quản lý khóa học, bài học tương tác, bài tập quiz âm thanh, thông báo đẩy thời gian thực và quản lý hồ sơ cá nhân.",
      "Tích hợp RESTful APIs, tối ưu hóa đồng bộ dữ liệu ngoại tuyến (SQLite) và truyền thông thời gian thực qua WebSockets.",
      "Phát triển và bảo trì hệ thống Backend APIs sử dụng Next.js API Routes, thiết kế lược đồ cơ sở dữ liệu MySQL tối ưu hóa truy vấn.",
      "Triển khai xác thực và phân quyền người dùng bảo mật cao bằng JWT Authentication & RBAC.",
      "Phối hợp chặt chẽ cùng Product Owner, UI/UX Designer và đội ngũ QA trong quy trình Agile/Scrum để nâng cao trải nghiệm ứng dụng trên cả Android và iOS.",
    ],
    descriptionEn: [
      "Participated in engineering and maintaining a large-scale educational platform serving students, teachers, and parents.",
      "Developed core mobile application features using Flutter: course navigation, multimedia lessons, audio-driven quizzes, push notifications, and user profiles.",
      "Integrated RESTful APIs, optimized offline data caching with SQLite, and implemented real-time WebSockets synchronization.",
      "Built and maintained backend APIs using Next.js API Routes, designing and indexing MySQL database schemas for maximum throughput.",
      "Implemented secure JWT authentication and role-based access control (RBAC).",
      "Collaborated with Product Owners, UI/UX Designers, and QA Engineers in Agile sprints to ensure top performance on Android and iOS platforms.",
    ],
    techUsed: ["Flutter", "Dart", "Riverpod", "Bloc", "Next.js", "Node.js", "MySQL", "WebSockets", "SQLite", "Docker"],
    achievements: [
      "Tối ưu hóa thời gian tải màn hình ứng dụng Flutter giảm 40% nhờ bộ nhớ đệm và Riverpod state management.",
      "Đảm bảo ứng dụng chạy mượt mà 60 FPS trên cả thiết bị Android cấu hình thấp và iOS đời mới.",
    ],
    achievementsEn: [
      "Reduced mobile screen load time by 40% through intelligent offline caching and Riverpod state management.",
      "Maintained smooth 60 FPS performance across a wide spectrum of Android and iOS devices.",
    ],
  },
  {
    id: "gdsc-club",
    role: "Trưởng ban Di động & Cố vấn Kỹ thuật (Mobile Department Lead)",
    roleEn: "Mobile Department Lead & Technical Mentor",
    company: "Google Developer Student Clubs (GDSC)",
    companyEn: "Google Developer Student Clubs (GDSC)",
    period: "2022 - 2024",
    periodEn: "2022 - 2024",
    location: "Hà Nội, Việt Nam",
    locationEn: "Hanoi, Vietnam",
    type: "Hoạt động Chuyên môn & Cộng đồng",
    typeEn: "Community & Technical Leadership",
    description: [
      "Dẫn dắt các hoạt động nghiên cứu phát triển mảng Mobile và chủ trì các buổi chia sẻ chuyên sâu (Tech Talks) về Flutter & Dart.",
      "Hướng dẫn, kèm cặp hơn 30 thành viên mới tiếp cận lập trình di động, kiến trúc Clean Architecture và State Management (Bloc, Provider).",
      "Tổ chức các buổi workshop thực hành xây dựng ứng dụng di động kết nối Firebase và REST APIs.",
    ],
    descriptionEn: [
      "Led mobile development research and hosted technical knowledge-sharing sessions on Flutter & Dart.",
      "Mentored 30+ junior developers in mastering mobile development fundamentals, Clean Architecture, and State Management (Bloc, Provider).",
      "Organized hands-on workshops guiding students to build cross-platform apps connected with Firebase and REST APIs.",
    ],
    techUsed: ["Flutter", "Dart", "Firebase", "Git", "Clean Architecture", "Mentorship"],
    achievements: [
      "Đào tạo thành công nhiều lứa thành viên có sản phẩm thực tế và đạt giải thưởng trong các cuộc thi học thuật.",
    ],
    achievementsEn: [
      "Successfully guided multiple club members to build working applications and win prizes in university hackathons.",
    ],
  },
];

export const EDUCATION: Education = {
  id: "humg",
  degree: "Kỹ sư Kỹ thuật Phần mềm (Software Engineering)",
  degreeEn: "Bachelor of Software Engineering",
  school: "Trường Đại học Mỏ - Địa chất (Hanoi University of Mining and Geology)",
  schoolEn: "Hanoi University of Mining and Geology (HUMG)",
  period: "2021 - 2026",
  gpa: "3.12 / 4.0",
  honors: [
    "🏆 Giải Nhì Hội nghị Nghiên cứu Khoa học Sinh viên cấp Khoa (2023)",
    "🎓 Học bổng Khuyến khích Học tập Sinh viên Xuất sắc (2022)",
    "⭐ Đạt chứng nhận Hoàn thành xuất sắc nhiệm vụ Ban Công nghệ GDSC",
  ],
  honorsEn: [
    "🏆 Second Prize - Faculty-Level Scientific Research Competition (2023)",
    "🎓 Academic Excellence Scholarship Recipient (2022)",
    "⭐ Recognized for Outstanding Leadership at GDSC Mobile Department",
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: "Mobile Development (Flutter & Dart)",
    nameEn: "Mobile Development (Flutter & Dart)",
    icon: "Smartphone",
    skills: [
      { name: "Flutter (iOS & Android)", level: "Advanced", highlight: true },
      { name: "Dart", level: "Advanced", highlight: true },
      { name: "Riverpod", level: "Advanced", highlight: true },
      { name: "BLoC Pattern", level: "Advanced", highlight: true },
      { name: "Provider / GetX", level: "Proficient" },
      { name: "Clean Architecture", level: "Advanced", highlight: true },
      { name: "RESTful API & Dio Retry", level: "Advanced", highlight: true },
      { name: "SQLite & Secure Storage", level: "Advanced" },
      { name: "WebSockets & Notifications", level: "Proficient" },
      { name: "App Links & Deep Linking", level: "Proficient" },
      { name: "Syncfusion (DataGrid, PDF)", level: "Proficient" },
      { name: "Mobile Scanner (QR/Barcode)", level: "Proficient" },
    ],
  },
  {
    name: "Frontend & Web Development",
    nameEn: "Frontend & Web Development",
    icon: "Globe",
    skills: [
      { name: "Next.js (App Router)", level: "Advanced", highlight: true },
      { name: "ReactJS", level: "Advanced", highlight: true },
      { name: "TypeScript", level: "Advanced", highlight: true },
      { name: "JavaScript (ES6+)", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced", highlight: true },
      { name: "Framer Motion", level: "Proficient" },
      { name: "HTML5 & CSS3 Responsive", level: "Advanced" },
    ],
  },
  {
    name: "Backend & Database",
    nameEn: "Backend & Database",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Proficient", highlight: true },
      { name: "Next.js API Routes", level: "Advanced", highlight: true },
      { name: "MySQL (Schema & Indexing)", level: "Proficient", highlight: true },
      { name: "RESTful APIs Design", level: "Advanced", highlight: true },
      { name: "JWT Auth & RBAC", level: "Advanced", highlight: true },
      { name: "Firebase (Auth, Firestore)", level: "Proficient" },
    ],
  },
  {
    name: "Tools & DevOps",
    nameEn: "Tools & DevOps",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Advanced", highlight: true },
      { name: "Postman API Testing", level: "Advanced" },
      { name: "Docker", level: "Proficient" },
      { name: "FVM (Flutter Version Mgmt)", level: "Advanced" },
      { name: "Android Studio & Keystore", level: "Advanced" },
      { name: "Xcode & CocoaPods", level: "Proficient" },
      { name: "Agile / Scrum Methodology", level: "Advanced" },
    ],
  },
];

export const HOBBIES = [
  { name: "Cầu lông (Badminton)", nameEn: "Badminton", icon: "🏸" },
  { name: "Bóng đá (Football)", nameEn: "Football", icon: "⚽" },
  { name: "Khám phá công nghệ mới", nameEn: "Exploring Tech & AI", icon: "🚀" },
];
