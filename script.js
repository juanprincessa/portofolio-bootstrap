// Inisialisasi Lucide Icons
if (typeof lucide !== 'undefined') {
  lucide.createIcons();
}

// 1. KAMUS TERJEMAHAN 3 BAHASA (ID, EN, ZH MANDARIN)
const translations = {
  id: {
    navAbout: "Tentang Saya",
    navProjects: "Proyek",
    navSkills: "Keahlian",
    navCert: "Sertifikat",
    navContact: "Kontak",
    heroBadge: "Portofolio Pelajar TJKT • SMKN 1 Blitar",
    heroGreeting: "Halo, selamat datang! Perkenalkan, saya",
    heroSubtitle: "Siswa SMKN 1 Blitar Jurusan Teknik Jaringan Komputer dan Telekomunikasi (TJKT) yang antusias pada konfigurasi jaringan MikroTik (Winbox), perancangan topologi, dan pengembangan solusi database kasir yang estetik.",
    heroCtaProjects: "Lihat Proyek Saya",
    heroCtaContact: "Hubungi Saya",
    quoteLabel: "Quote of the Moment",
    quoteFloatBtn: "Terbangkan Quote",
    quoteBtn: "Ganti Quote",
    badgeDept: "Jurusan TJKT",
    badgeNet: "Network Config",
    aboutTag: "Profil Singkat",
    aboutTitle: "Tentang Saya",
    aboutSchoolBadge: "SMKN 1 Blitar • Jurusan TJKT",
    aboutDesc1: "Saya Juan Pincessa Dee Cherista, seorang siswa aktif di SMKN 1 Blitar pada kompetensi keahlian Teknik Jaringan Komputer dan Telekomunikasi (TJKT). Saya memiliki ketertarikan mendalam pada infrastruktur jaringan komputer, konfigurasi perangkat router, serta pengembangan aplikasi berbasis database.",
    aboutDesc2: "Selama belajar di jurusan TJKT, saya terbiasa merancang topologi jaringan yang rapi, melakukan manajemen jaringan MikroTik menggunakan Winbox, serta membangun sistem database dan aplikasi kasir (Point of Sale) yang fungsional dan mudah digunakan.",
    aboutCard1Title: "Teknik Jaringan (Network Engineering)",
    aboutCard1Sub: "Topologi LAN/WAN, VLAN, & Routing MikroTik Winbox",
    aboutCard2Title: "Manajemen Server & Database",
    aboutCard2Sub: "Struktur basis data relasional SQL & administrasi sistem",
    aboutCard3Title: "Pengembangan Aplikasi Kasir & Web",
    aboutCard3Sub: "Sistem Point of Sale (POS) terintegrasi dan antarmuka modern",
    projectsTag: "Karya & Praktikum",
    projectsTitle: "Proyek Saya",
    filterAll: "Semua Proyek",
    filterNet: "Jaringan",
    filterSoft: "Database & Kasir",
    viewDetail: "Klik untuk Perbesar",
    projDbTitle: "Sistem Manajemen Database",
    projDbDesc: "Perancangan struktur tabel relasional, normalisasi data, relasi primary-foreign key, serta pengelolaan query SQL untuk penyimpanan data yang rapi dan akurat.",
    projTopoTitle: "Desain Topologi Jaringan",
    projTopoDesc: "Arsitektur topologi jaringan skala sekolah dan kantor meliputi pembagian subnet IP, konfigurasi routing statis/dinamis, VLAN, serta manajemen gateway router.",
    projKasirTitle: "Aplikasi Kasir (POS)",
    projKasirDesc: "Sistem kasir terintegrasi untuk pencatatan transaksi penjualan, perhitungan total otomatis, pengelolaan stok barang, serta rekap laporan harian.",
    btnInspect: "Lihat Detail",
    loadLocal: "Pratinjau File",
    skillsTag: "Kompetensi Teknis",
    skillsTitle: "Keahlian & Tools",
    skillFilterAll: "Semua Keahlian",
    skillFilterNet: "Jaringan & Winbox",
    skillFilterDev: "Database & Aplikasi",
    winboxBadge: "Keahlian Utama Jaringan",
    winboxDesc: "Mengoperasikan Winbox untuk konfigurasi router MikroTik mulai dari pengaturan IP Address, DHCP Server, NAT Firewall, Manajemen Bandwidth (Simple Queue), Hotspot Login, hingga pemantauan trafik jaringan secara real-time.",
    tagNet: "Jaringan",
    tagDb: "Database",
    tagApp: "Aplikasi",
    tagInfra: "Infrastruktur",
    tagServer: "Server",
    skill1Sub: "Konfigurasi Gateway, DHCP Server, Hotspot Portal, Firewall NAT, dan pembagian bandwidth jaringan.",
    skill2Name: "Topologi Jaringan & Routing",
    skill2Sub: "Perancangan arsitektur jaringan LAN/WAN, subnetting IP, VLAN segmentation, dan konfigurasi switch.",
    skill3Name: "Database Management (MySQL/SQL)",
    skill3Sub: "Pemodelan ERD, perancangan tabel relasional, serta pengelolaan query CRUD untuk kebutuhan aplikasi.",
    skill4Name: "Pengembangan Aplikasi Kasir & Web",
    skill4Sub: "Membangun alur transaksi Point of Sale (POS), manajemen stok produk, dan antarmuka web responsif.",
    skill5Name: "Instalasi LAN/WAN & Fiber Optic",
    skill5Sub: "Terminasi kabel UTP RJ45 (Straight/Cross), dasar penyambungan fiber optik, dan pengujian konektivitas.",
    skill6Name: "Administrasi Server Linux",
    skill6Sub: "Pengelolaan layanan dasar server berbasis Linux, konfigurasi jaringan terminal, dan pemeliharaan sistem.",
    certTag: "Pencapaian & Kompetensi",
    certTitle: "Sertifikat",
    certZoom: "Klik untuk Memperbesar Sertifikat",
    certCardTitle: "Sertifikat Kompetensi & Pelatihan TJKT",
    certCardDesc: "Bukti pencapaian dan kualifikasi kompetensi di bidang Teknik Jaringan Komputer dan Telekomunikasi selama menempuh pendidikan di SMKN 1 Blitar.",
    certBtnView: "Lihat Layar Penuh",
    certBtnUpload: "Pratinjau sertif.jpeg",
    contactTag: "Mari Terhubung",
    contactTitle: "Kontak Saya",
    contactSubtitle: "Hubungi saya secara langsung melalui email atau kunjungi profil Instagram pribadi saya di bawah ini.",
    emailLabel: "Email Pribadi",
    emailHint: "Klik tombol di bawah untuk mengirim email langsung atau menyalin alamat email.",
    sendMailBtn: "Buka Aplikasi Email",
    copyEmailBtn: "Salin Email",
    igLabel: "Instagram Pribadi",
    igHint: "Ikuti keseharian dan dokumentasi kegiatan belajar saya di Instagram.",
    visitIgBtn: "Kunjungi Instagram",
    footerTagline: "Estetika Soft Pink • Berkarya dengan Hati & Teknologi 🌸",
    toastCopied: "Email juanprincessa@gmail.com berhasil disalin!",
    toastFileLoaded: "Gambar berhasil dimuat ke pratinjau!",
    toastQuoteLaunched: "Quote estetik diterbangkan ke layar! ✨"
  },
  en: {
    navAbout: "About Me",
    navProjects: "Projects",
    navSkills: "Skills",
    navCert: "Certificate",
    navContact: "Contact",
    heroBadge: "TJKT Student Portfolio • SMKN 1 Blitar",
    heroGreeting: "Hello, welcome! Let me introduce myself, I am",
    heroSubtitle: "A student at SMKN 1 Blitar majoring in Computer Network and Telecommunications Engineering (TJKT), passionate about MikroTik (Winbox) configuration, network topology design, and aesthetic cashier database solutions.",
    heroCtaProjects: "Explore My Projects",
    heroCtaContact: "Contact Me",
    quoteLabel: "Quote of the Moment",
    quoteFloatBtn: "Float Quote",
    quoteBtn: "Next Quote",
    badgeDept: "TJKT Major",
    badgeNet: "Network Config",
    aboutTag: "Brief Profile",
    aboutTitle: "About Me",
    aboutSchoolBadge: "SMKN 1 Blitar • TJKT Major",
    aboutDesc1: "I am Juan Pincessa Dee Cherista, an active student at SMKN 1 Blitar majoring in Computer Network and Telecommunications Engineering (TJKT). I have a deep passion for computer network infrastructure, router configuration, and database-driven application development.",
    aboutDesc2: "During my studies in TJKT, I have gained hands-on experience designing structured network topologies, managing MikroTik networks via Winbox, and building functional database systems and intuitive Point of Sale (POS) cashier applications.",
    aboutCard1Title: "Network Engineering",
    aboutCard1Sub: "LAN/WAN Topology, VLAN, & MikroTik Winbox Routing",
    aboutCard2Title: "Server & Database Management",
    aboutCard2Sub: "Relational SQL database modeling & system administration",
    aboutCard3Title: "Cashier & Web App Development",
    aboutCard3Sub: "Integrated Point of Sale (POS) systems & modern interfaces",
    projectsTag: "Works & Practicum",
    projectsTitle: "My Projects",
    filterAll: "All Projects",
    filterNet: "Networking",
    filterSoft: "Database & POS",
    viewDetail: "Click to Enlarge",
    projDbTitle: "Database Management System",
    projDbDesc: "Relational table structure design, data normalization, primary-foreign key relationships, and SQL query management for clean and accurate data storage.",
    projTopoTitle: "Network Topology Design",
    projTopoDesc: "School and enterprise-scale network architecture covering IP subnetting, static/dynamic routing configuration, VLAN segmentation, and router gateway management.",
    projKasirTitle: "Cashier Application (POS)",
    projKasirDesc: "Integrated Point of Sale system for recording sales transactions, automated total calculation, inventory management, and daily sales reporting.",
    btnInspect: "View Details",
    loadLocal: "Preview File",
    skillsTag: "Technical Competencies",
    skillsTitle: "Skills & Tools",
    skillFilterAll: "All Skills",
    skillFilterNet: "Networking & Winbox",
    skillFilterDev: "Database & Apps",
    winboxBadge: "Core Networking Skill",
    winboxDesc: "Operating Winbox for MikroTik RouterOS configuration including IP Addressing, DHCP Server, NAT Firewall, Bandwidth Management (Simple Queue), Hotspot Login, and real-time network traffic monitoring.",
    tagNet: "Networking",
    tagDb: "Database",
    tagApp: "Application",
    tagInfra: "Infrastructure",
    tagServer: "Server",
    skill1Sub: "Gateway configuration, DHCP Server, Hotspot Portal, NAT Firewall, and network bandwidth management.",
    skill2Name: "Network Topology & Routing",
    skill2Sub: "LAN/WAN network architecture design, IP subnetting, VLAN segmentation, and switch configuration.",
    skill3Name: "Database Management (MySQL/SQL)",
    skill3Sub: "ERD modeling, relational table design, and CRUD query management for application needs.",
    skill4Name: "Cashier & Web App Development",
    skill4Sub: "Building Point of Sale (POS) transaction flows, product inventory management, and responsive web interfaces.",
    skill5Name: "LAN/WAN & Fiber Optic Installation",
    skill5Sub: "UTP RJ45 cable termination (Straight/Cross), fiber optic splicing basics, and connectivity testing.",
    skill6Name: "Linux Server Administration",
    skill6Sub: "Managing basic Linux server services, terminal network configuration, and system maintenance.",
    certTag: "Achievements & Credentials",
    certTitle: "Certificate",
    certZoom: "Click to Enlarge Certificate",
    certCardTitle: "TJKT Competency & Training Certificate",
    certCardDesc: "Proof of achievement and technical qualification in Computer Network and Telecommunications Engineering during studies at SMKN 1 Blitar.",
    certBtnView: "View Fullscreen",
    certBtnUpload: "Preview sertif.jpeg",
    contactTag: "Let's Connect",
    contactTitle: "Contact Me",
    contactSubtitle: "Reach out directly via email or visit my personal Instagram profile below.",
    emailLabel: "Personal Email",
    emailHint: "Click the buttons below to send a direct email or copy the email address.",
    sendMailBtn: "Open Email App",
    copyEmailBtn: "Copy Email",
    igLabel: "Personal Instagram",
    igHint: "Follow my daily journey and learning documentation on Instagram.",
    visitIgBtn: "Visit Instagram",
    footerTagline: "Soft Pink Aesthetic • Creating with Heart & Technology 🌸",
    toastCopied: "Email juanprincessa@gmail.com copied to clipboard!",
    toastFileLoaded: "Image loaded into preview!",
    toastQuoteLaunched: "Aesthetic quote launched across the screen! ✨"
  },
  zh: {
    navAbout: "关于我",
    navProjects: "我的项目",
    navSkills: "专业技能",
    navCert: "荣誉证书",
    navContact: "联系方式",
    heroBadge: "计算机网络工程学生作品集 • SMKN 1 Blitar",
    heroGreeting: "你好，欢迎光临！请允许我自我介绍，我是",
    heroSubtitle: "就读于 SMKN 1 Blitar 计算机网络与电信工程专业（TJKT），专注于 MikroTik (Winbox) 路由配置、网络拓扑设计以及美观高效的数据库收银解决方案。",
    heroCtaProjects: "查看我的项目",
    heroCtaContact: "联系我",
    quoteLabel: "此刻语录",
    quoteFloatBtn: "放飞语录",
    quoteBtn: "切换语录",
    badgeDept: "TJKT 专业",
    badgeNet: "路由配置",
    aboutTag: "个人简介",
    aboutTitle: "关于我",
    aboutSchoolBadge: "SMKN 1 Blitar • TJKT 专业",
    aboutDesc1: "我是 Juan Pincessa Dee Cherista，目前就读于 SMKN 1 Blitar 计算机网络与电信工程专业（TJKT）。我对计算机网络基础设施、路由器配置以及基于数据库的应用程序开发充满热情。",
    aboutDesc2: "在 TJKT 专业学习期间，我熟练掌握结构化网络拓扑设计、使用 Winbox 管理 MikroTik 网络，并开发了数据库系统和直观易用的收银系统（POS）。",
    aboutCard1Title: "网络工程 (Network Engineering)",
    aboutCard1Sub: "局域网/广域网拓扑、VLAN 与 MikroTik Winbox 路由",
    aboutCard2Title: "服务器与数据库管理",
    aboutCard2Sub: "关系型 SQL 数据库建模与系统管理",
    aboutCard3Title: "收银与 Web 应用开发",
    aboutCard3Sub: "集成化 POS 收银系统与现代响应式界面",
    projectsTag: "作品与实训",
    projectsTitle: "我的项目",
    filterAll: "全部项目",
    filterNet: "网络工程",
    filterSoft: "数据库与收银",
    viewDetail: "点击放大查看",
    projDbTitle: "数据库管理系统",
    projDbDesc: "关系型数据表结构设计、数据规范化、主外键关联以及 SQL 查询管理，实现整洁准确的数据存储。",
    projTopoTitle: "网络拓扑架构设计",
    projTopoDesc: "校园及企业级网络拓扑架构，涵盖 IP 子网划分、静态/动态路由配置、VLAN 隔离以及网关路由管理。",
    projKasirTitle: "收银管理系统 (POS)",
    projKasirDesc: "集成化收银系统，支持销售交易记录、自动金额计算、商品库存管理以及每日销售报表生成。",
    btnInspect: "查看详情",
    loadLocal: "预览本地文件",
    skillsTag: "技术能力",
    skillsTitle: "技能与工具",
    skillFilterAll: "全部技能",
    skillFilterNet: "网络与 Winbox",
    skillFilterDev: "数据库与应用",
    winboxBadge: "核心网络技能",
    winboxDesc: "熟练操作 Winbox 进行 MikroTik RouterOS 配置，涵盖 IP 地址分配、DHCP 服务器、NAT 防火墙、带宽管理（Simple Queue）、热点认证及实时流量监控。",
    tagNet: "网络工程",
    tagDb: "数据库",
    tagApp: "应用开发",
    tagInfra: "基础设施",
    tagServer: "服务器",
    skill1Sub: "网关配置、DHCP 服务器、热点门户、NAT 防火墙与网络带宽分配。",
    skill2Name: "网络拓扑与路由配置",
    skill2Sub: "LAN/WAN 网络架构设计、IP 子网划分、VLAN 隔离与交换机配置。",
    skill3Name: "数据库管理 (MySQL/SQL)",
    skill3Sub: "ERD 建模、关系型数据表设计以及满足应用需求的 CRUD 查询管理。",
    skill4Name: "收银与 Web 应用开发",
    skill4Sub: "构建 POS 收银交易流程、商品库存管理以及现代响应式网页界面。",
    skill5Name: "LAN/WAN 布线与光纤基础",
    skill5Sub: "UTP RJ45 网线制作（直通/交叉）、光纤熔接基础与网络连通性测试。",
    skill6Name: "Linux 服务器管理",
    skill6Sub: "Linux 基础服务器服务管理、终端网络配置以及日常系统维护。",
    certTag: "成就与资质",
    certTitle: "荣誉证书",
    certZoom: "点击全屏查看证书",
    certCardTitle: "TJKT 专业技能与培训证书",
    certCardDesc: "在 SMKN 1 Blitar 计算机网络与电信工程专业学习期间获得的专业能力认证与实训成果证明。",
    certBtnView: "全屏查看",
    certBtnUpload: "预览 sertif.jpeg",
    contactTag: "保持联系",
    contactTitle: "联系方式",
    contactSubtitle: "欢迎通过下方电子邮件直接联系我，或访问我的个人 Instagram 主页。",
    emailLabel: "个人邮箱",
    emailHint: "点击下方按钮直接发送邮件或复制邮箱地址。",
    sendMailBtn: "打开邮件应用",
    copyEmailBtn: "复制邮箱",
    igLabel: "个人 Instagram",
    igHint: "在 Instagram 上关注我的日常与学习记录。",
    visitIgBtn: "访问 Instagram",
    footerTagline: "柔和粉色美学 • 以热爱与科技创造价值 🌸",
    toastCopied: "已复制邮箱 juanprincessa@gmail.com！",
    toastFileLoaded: "图片已成功加载预览！",
    toastQuoteLaunched: "唯美语录已放飞到屏幕上！✨"
  }
};

// 2. KOLEKSI QUOTES BERTERBANGAN DALAM 3 BAHASA
const aestheticQuotes = [
  {
    id: "Teknologi jaringan menghubungkan perangkat, tetapi ketekunan dan kelembutan hatilah yang menghubungkan masa depan.",
    en: "Networking technology connects devices, but perseverance and a gentle heart connect the future.",
    zh: "网络技术连接设备，而坚持与温柔的心连接未来。",
    author: "Juan Pincessa Dee Cherista"
  },
  {
    id: "Koneksi terindah lahir dari ketekunan dan hati yang lembut.",
    en: "The most beautiful connections are born from perseverance and a gentle heart.",
    zh: "最美好的连接，源于坚持与温柔的内心。",
    author: "Soft Pink Reflections"
  },
  {
    id: "Setiap paket data yang sampai berawal dari topologi yang terencana.",
    en: "Every data packet that reaches its destination starts with a well-planned topology.",
    zh: "每一个抵达终点的网络数据包，都始于精心规划的拓扑。",
    author: "TJKT • SMKN 1 Blitar"
  },
  {
    id: "Belajar dengan anggun, berkarya dengan logika.",
    en: "Learn with grace, create with logic.",
    zh: "优雅地学习，理性地创造。",
    author: "Juan Pincessa"
  },
  {
    id: "Mimpi yang dirawat dengan disiplin akan mekar indah pada waktunya.",
    en: "Dreams nurtured with discipline will bloom beautifully in their own time.",
    zh: "用自律浇灌的梦想，终将在属于它的时刻绚丽绽放。",
    author: "Sakura Notes"
  }
];

let currentLang = 'id';
let currentQuoteIndex = 0;

// 3. FUNGSI GANTI BAHASA (ID / EN / ZH)
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  ['id', 'en', 'zh'].forEach(code => {
    const btn = document.getElementById(`lang-btn-${code}`);
    if (btn) {
      btn.classList.toggle('active', code === lang);
    }
  });

  const dict = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  // Perbarui quote utama dan quote berterbangan
  renderQuote();
  updateAmbientQuotes();
}

// 4. QUOTE INTERAKTIF & AKSEN QUOTE BERTERBANGAN
function renderQuote() {
  const q = aestheticQuotes[currentQuoteIndex];
  const textEl = document.getElementById('quoteText');
  const authorEl = document.getElementById('quoteAuthor');
  textEl.style.opacity = '0';
  setTimeout(() => {
    textEl.textContent = `"${q[currentLang]}"`;
    authorEl.textContent = `— ${q.author}`;
    textEl.style.opacity = '1';
  }, 150);
}

function nextQuote() {
  currentQuoteIndex = (currentQuoteIndex + 1) % aestheticQuotes.length;
  renderQuote();
}

function updateAmbientQuotes() {
  const ambientIds = ['ambient-q-0', 'ambient-q-1', 'ambient-q-2'];
  ambientIds.forEach((elId, idx) => {
    const el = document.getElementById(elId);
    const quoteObj = aestheticQuotes[(idx + 1) % aestheticQuotes.length];
    if (el && quoteObj) {
      el.textContent = `"${quoteObj[currentLang]}"`;
    }
  });
}

// Terbangkan Gelembung Quote Baru ke Layar saat Tombol Diklik
function launchFloatingQuote() {
  const container = document.getElementById('launchedQuotesContainer');
  const q = aestheticQuotes[currentQuoteIndex];
  const bubble = document.createElement('div');

  const randomLeft = Math.floor(Math.random() * 55) + 12; // 12% - 67%
  const randomBottom = Math.floor(Math.random() * 25) + 15; // 15% - 40%

  bubble.className = 'quote-launch position-fixed launched-quote-bubble shadow-blush-lg d-flex align-items-center gap-2';
  bubble.style.left = `${randomLeft}%`;
  bubble.style.bottom = `${randomBottom}%`;
  bubble.innerHTML = `
    <span class="text-pink-soft fs-6 flex-shrink-0">🌸</span>
    <p class="font-serif-display fst-italic small text-berry-dark mb-0 lh-sm">"${q[currentLang]}"</p>
  `;

  container.appendChild(bubble);
  showToast(translations[currentLang].toastQuoteLaunched);

  setTimeout(() => {
    bubble.remove();
  }, 5600);
}

// Kelopak Sakura Lembut Melayang
function createSakuraPetals() {
  const layer = document.getElementById('ambientQuotesLayer');
  const petalCount = 10;
  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    petal.className = 'sakura-petal';
    petal.textContent = i % 2 === 0 ? '🌸' : '✿';
    petal.style.left = `${Math.random() * 96}vw`;
    petal.style.fontSize = `${Math.random() * 10 + 11}px`;
    petal.style.animationDuration = `${Math.random() * 12 + 14}s`;
    petal.style.animationDelay = `${Math.random() * 10}s`;
    layer.appendChild(petal);
  }
}

// 5. FILTER PROYEK & FILTER SKILL (BOOTSTRAP GRID)
function filterProjects(category) {
  document.querySelectorAll('.proj-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === category);
  });

  document.querySelectorAll('.project-item').forEach(item => {
    const itemCat = item.getAttribute('data-category');
    item.classList.toggle('d-none', !(category === 'all' || itemCat === category));
  });
}

function filterSkills(category) {
  document.querySelectorAll('.skill-filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-skill-filter') === category);
  });

  document.querySelectorAll('.skill-item').forEach(item => {
    const itemCat = item.getAttribute('data-skill-cat');
    item.classList.toggle('d-none', !(category === 'all' || itemCat === category));
  });
}

// 6. FALLBACK GAMBAR (MENDUKUNG TOPOG.JPEG MAUPUN TOPOLOGI.JPEG + ILUSTRASI SOFT PINK)
function handleTopogFallback(imgEl) {
  if (!imgEl.dataset.triedAlt) {
    imgEl.dataset.triedAlt = 'true';
    imgEl.src = 'topologi.jpeg';
  } else {
    handleImageFallback(imgEl, 'topologi');
  }
}

function handleImageFallback(imgEl, type) {
  imgEl.onerror = null;
  const svgs = {
    profile: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
      <defs>
        <linearGradient id="softG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE4EE"/>
          <stop offset="100%" stop-color="#FBCFE8"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#softG)"/>
      <circle cx="200" cy="145" r="64" fill="#FFF5F8" stroke="#F472B6" stroke-width="4"/>
      <path d="M92 365 C92 275, 308 275, 308 365 Z" fill="#FFF5F8" stroke="#F472B6" stroke-width="4"/>
      <rect x="85" y="330" width="230" height="36" rx="18" fill="#F472B6"/>
      <text x="200" y="353" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">pp.jpeg • Juan Pincessa</text>
    </svg>`,
    database: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="600" height="360">
      <rect width="600" height="360" fill="#FFE4EE"/>
      <ellipse cx="300" cy="100" rx="110" ry="30" fill="#F472B6"/>
      <path d="M190 100 v60 c0 16 49 30 110 30 s110-14 110-30 v-60" fill="#F9A8D4"/>
      <path d="M190 160 v60 c0 16 49 30 110 30 s110-14 110-30 v-60" fill="#EC4899"/>
      <text x="300" y="305" font-family="sans-serif" font-size="19" font-weight="bold" fill="#702447" text-anchor="middle">database.jpeg • Relational Database</text>
    </svg>`,
    topologi: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="600" height="360">
      <rect width="600" height="360" fill="#FFE4EE"/>
      <line x1="300" y1="95" x2="160" y2="215" stroke="#EC4899" stroke-width="4"/>
      <line x1="300" y1="95" x2="300" y2="215" stroke="#EC4899" stroke-width="4"/>
      <line x1="300" y1="95" x2="440" y2="215" stroke="#EC4899" stroke-width="4"/>
      <circle cx="300" cy="95" r="36" fill="#F472B6"/>
      <rect x="125" y="195" width="70" height="48" rx="12" fill="#F9A8D4"/>
      <rect x="265" y="195" width="70" height="48" rx="12" fill="#F9A8D4"/>
      <rect x="405" y="195" width="70" height="48" rx="12" fill="#F9A8D4"/>
      <text x="300" y="305" font-family="sans-serif" font-size="19" font-weight="bold" fill="#702447" text-anchor="middle">topog.jpeg • Network Topology</text>
    </svg>`,
    kasir: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="600" height="360">
      <rect width="600" height="360" fill="#FFE4EE"/>
      <rect x="175" y="65" width="250" height="165" rx="20" fill="#F472B6"/>
      <rect x="195" y="85" width="210" height="75" rx="12" fill="#FFF5F8"/>
      <text x="300" y="130" font-family="monospace" font-size="22" font-weight="bold" fill="#EC4899" text-anchor="middle">POS KASIR</text>
      <rect x="215" y="180" width="170" height="25" rx="10" fill="#FFD1E3"/>
      <text x="300" y="305" font-family="sans-serif" font-size="19" font-weight="bold" fill="#702447" text-anchor="middle">kasir.jpeg • Aplikasi Kasir</text>
    </svg>`,
    certificate: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" width="800" height="500">
      <rect width="800" height="500" fill="#FFF5F8"/>
      <rect x="28" y="28" width="744" height="444" rx="28" fill="#FFE4EE" stroke="#F472B6" stroke-width="5"/>
      <circle cx="400" cy="145" r="46" fill="#FFF5F8" stroke="#EC4899" stroke-width="4"/>
      <text x="400" y="154" font-family="sans-serif" font-size="28" text-anchor="middle">🌸</text>
      <text x="400" y="245" font-family="sans-serif" font-size="26" font-weight="bold" fill="#501833" text-anchor="middle">SERTIFIKAT KOMPETENSI TJKT</text>
      <text x="400" y="290" font-family="sans-serif" font-size="19" font-weight="bold" fill="#EC4899" text-anchor="middle">Juan Pincessa Dee Cherista • SMKN 1 Blitar</text>
      <text x="400" y="355" font-family="sans-serif" font-size="15" fill="#702447" text-anchor="middle">Letakkan file sertif.jpeg di folder yang sama atau klik "Pratinjau sertif.jpeg"</text>
    </svg>`
  };

  const encoded = encodeURIComponent(svgs[type] || svgs.profile);
  imgEl.src = `data:image/svg+xml;charset=UTF-8,${encoded}`;
}

// 7. PRATINJAU FILE LOKAL
function previewLocalFile(event, targetImgId) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const img = document.getElementById(targetImgId);
    if (img) {
      img.src = e.target.result;
      showToast(translations[currentLang].toastFileLoaded);
    }
  };
  reader.readAsDataURL(file);
}

// 8. BOOTSTRAP 5 LIGHTBOX MODAL
function openProjectModal(key) {
  const dict = translations[currentLang];
  const map = {
    database: {
      imgId: 'img-database',
      title: dict.projDbTitle,
      desc: dict.projDbDesc,
      tags: ['Database', 'SQL', 'ERD', 'database.jpeg']
    },
    topologi: {
      imgId: 'img-topologi',
      title: dict.projTopoTitle,
      desc: dict.projTopoDesc,
      tags: ['Topologi Jaringan', 'TJKT', 'Winbox', 'topog.jpeg']
    },
    kasir: {
      imgId: 'img-kasir',
      title: dict.projKasirTitle,
      desc: dict.projKasirDesc,
      tags: ['Aplikasi Kasir', 'Point of Sale', 'Database', 'kasir.jpeg']
    }
  };

  const item = map[key];
  if (!item) return;

  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalImg').src = document.getElementById(item.imgId).src;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalTags').innerHTML = item.tags
    .map(t => `<span class="badge rounded-pill badge-softpink">${t}</span>`)
    .join('');

  const modalEl = document.getElementById('lightboxModal');
  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
}

function openCertificateModal() {
  const dict = translations[currentLang];
  document.getElementById('modalTitle').textContent = dict.certCardTitle;
  document.getElementById('modalImg').src = document.getElementById('certImage').src;
  document.getElementById('modalDesc').textContent = dict.certCardDesc;
  document.getElementById('modalTags').innerHTML = `
    <span class="badge rounded-pill badge-softpink">sertif.jpeg</span>
    <span class="badge rounded-pill badge-softpink">TJKT • SMKN 1 Blitar</span>
  `;

  const modalEl = document.getElementById('lightboxModal');
  const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
  bsModal.show();
}

function closeModal() {
  const modalEl = document.getElementById('lightboxModal');
  const bsModal = bootstrap.Modal.getInstance(modalEl);
  if (bsModal) {
    bsModal.hide();
  }
}

// 9. SALIN EMAIL
function copyEmail() {
  const email = 'juanprincessa@gmail.com';
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(email).then(() => {
      showToast(translations[currentLang].toastCopied);
    }).catch(() => {
      fallbackCopyEmail(email);
    });
  } else {
    fallbackCopyEmail(email);
  }
}

function fallbackCopyEmail(email) {
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);
  showToast(translations[currentLang].toastCopied);
}

// 10. BOOTSTRAP 5 TOAST, MOBILE NAVBAR COLLAPSE & SCROLL REVEAL
function showToast(msg) {
  const toastEl = document.getElementById('toast');
  document.getElementById('toastMessage').textContent = msg;
  const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3200 });
  bsToast.show();
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileMenu && mobileMenu.classList.contains('show')) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(mobileMenu);
    bsCollapse.hide();
  }
}

document.getElementById('currentYear').textContent = new Date().getFullYear();
createSakuraPetals();

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(section => observer.observe(section));