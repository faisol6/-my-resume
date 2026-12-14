/* ==========================================================
   FAISORN // EXPRESS — Interactive Train Portfolio Engine
   14 Stops · 5 Time-of-Day Zones · Web Audio Chimes · TH/EN
   ========================================================== */

const UI_TEXT = {
  th: {
    brandSub: "KNIGHT'S JOURNEY · LVL 06",
    tabIntro: 'แนะนำตัว',
    tabLive: 'แอปออนไลน์',
    tabProjects: 'ผลงานระบบ',
    tabExp: 'กิจกรรม & งาน',
    tabContact: 'ปราบมังกร',
    btnPlay: 'ผจญภัยอัตโนมัติ',
    btnPause: 'หยุดชั่วคราว',
    btnOverview: 'ดูทั้งหมด',
    hintScroll: 'เลื่อน / ปุ่มลูกศร',
    signScroll: 'เลื่อนเมาส์ หรือ กดลูกศร เพื่อควบม้าออกผจญภัย',
    mobPrev: 'ก่อนหน้า',
    mobNext: 'ด่านถัดไป',
    ovHeading: 'ภาพรวมภารกิจ ผลงาน ประสบการณ์ และเอกสารทั้งหมด',
    ovBackToTrain: 'กลับสู่โหมดอัศวิน',
    btnOpenApp: 'เปิดใช้งานจริง ↗',
    btnGitHub: 'ดูโค้ด GitHub',
    btnGallery: 'ดูภาพหน้าจอ',
    btnAllSkills: 'ดูสกิลครบทั้ง 6 หมวด',
    btnResumePack: 'เลือกดาวน์โหลดเรซูเม่ (3 ฉบับ)',
    btnCopy: 'คัดลอก',
    copied: 'คัดลอกเรียบร้อยแล้ว: ',
    btnWatchYT: 'ดูบน YouTube ↗',
    btnPlayTrailer: 'เล่นวิดีโอตัวอย่าง ▶',
    honkMsg: 'ฮี้! มุ่งหน้าสู่ปราสาทมังกรไปด้วยกันครับ! ⚔️',
    dragonRoar: '🔥 ROAR! คลิกเพื่อปราบมังกร!',
    dragonSlain: '✨ ปราบมังกรสำเร็จ! พร้อมเริ่มงานกับคุณแล้ว!'
  },
  en: {
    brandSub: "KNIGHT'S JOURNEY · LVL 06",
    tabIntro: 'Hero',
    tabLive: 'Live Quests',
    tabProjects: 'Systems',
    tabExp: 'Guild & Work',
    tabContact: 'Dragon Boss',
    btnPlay: 'Auto Quest',
    btnPause: 'Pause',
    btnOverview: 'Overview',
    hintScroll: 'Scroll / Arrow Keys',
    signScroll: 'Scroll or press arrow keys to gallop onward',
    mobPrev: 'Prev',
    mobNext: 'Next Quest',
    ovHeading: 'All Quests — Portfolio & Documents Overview',
    ovBackToTrain: 'Back to Knight Mode',
    btnOpenApp: 'Open Live App ↗',
    btnGitHub: 'GitHub Repo',
    btnGallery: 'View Screenshots',
    btnAllSkills: 'View All 6 Skill Groups',
    btnResumePack: 'Download Resume (3 Editions)',
    btnCopy: 'Copy',
    copied: 'Copied to clipboard: ',
    btnWatchYT: 'Watch on YouTube ↗',
    btnPlayTrailer: 'Play Trailer ▶',
    honkMsg: 'Charge! Onward to the Dragon’s Lair! ⚔️',
    dragonRoar: '🔥 ROAR! Click to slay the Dragon!',
    dragonSlain: '✨ Dragon Defeated! Ready to join your quest!'
  }
};

const ZONES = {
  dawn: {
    th: 'REALM 01 · DAWN — อาณาจักรเริ่มต้น ยะลา–ปัตตานี',
    en: 'REALM 01 · DAWN — Starting Kingdom Yala–Pattani',
    warp: 'REALM 01 // DAWN KINGDOM'
  },
  morning: {
    th: 'REALM 02 · MORNING — หุบเขาเว็บแอปออนไลน์ (Live Quests)',
    en: 'REALM 02 · MORNING — Valley of Live Web Apps',
    warp: 'REALM 02 // LIVE WEB QUESTS'
  },
  golden: {
    th: 'REALM 03 · GOLDEN HOUR — ป้อมปราการระบบองค์กร & เกม 3D',
    en: 'REALM 03 · GOLDEN HOUR — Enterprise Citadel & 3D Game',
    warp: 'REALM 03 // CITADEL & 3D'
  },
  twilight: {
    th: 'REALM 04 · TWILIGHT — ลานประลอง ชมรมไอที & ประสบการณ์',
    en: 'REALM 04 · TWILIGHT — Guild Hall, Media & Career',
    warp: 'REALM 04 // GUILD & CAREER'
  },
  night: {
    th: 'REALM 05 · DRAGON’S LAIR — รังมังกร · ภารกิจสุดท้าย & ติดต่อ',
    en: 'REALM 05 · DRAGON’S LAIR — Final Boss & Contact',
    warp: 'FINAL REALM // DRAGON’S LAIR'
  }
};

const RESUMES = [
  {
    icon: '🗂️',
    href: 'assets/docs/Faisorn_Resume_Coordinator_TH.pdf',
    title: { th: 'ฉบับผู้ประสานงาน & งานทั่วไป (TH)', en: 'Coordinator & Admin Resume (TH)' },
    sub: { th: 'ธุรการ · ประสานงานหลักสูตร · ไอที & สื่อ (2 หน้า)', en: 'Coordination · Admin · IT Support & Media (Thai)' }
  },
  {
    icon: '💻',
    href: 'assets/docs/Faisorn_Resume_Developer_TH.pdf',
    title: { th: 'ฉบับโปรแกรมเมอร์ / นักพัฒนา (TH)', en: 'Software Developer Resume (TH)' },
    sub: { th: 'Full-Stack · Frontend · Mobile (ภาษาไทย 3 หน้า)', en: 'Full-Stack · Frontend · Mobile (Thai)' }
  },
  {
    icon: '🌐',
    href: 'assets/docs/Faisorn_CV_Engineer_EN.pdf',
    title: { th: 'Software Engineer CV (EN)', en: 'Software Engineer CV (EN)' },
    sub: { th: 'Senior Frontend & Full-Stack (English 3 Pages)', en: 'Senior Frontend & Full-Stack (English)' }
  }
];

const SKILL_GROUPS = [
  {
    icon: '💻',
    title: { th: 'พัฒนาเว็บไซต์ & Frontend', en: 'Frontend & UI Engineering' },
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3 / SCSS / LESS', 'Tailwind CSS', 'MUI', 'Ant Design', 'Styled-Components', 'PWA', 'i18next']
  },
  {
    icon: '📱',
    title: { th: 'แอปมือถือ & แพลตฟอร์ม', en: 'Mobile & LINE Platforms' },
    items: ['React Native', 'Flutter', 'Dart', 'Provider', 'Dio', 'Method Channel', 'Android & iOS Release', 'LINE LIFF', 'LINE OA']
  },
  {
    icon: '⚙️',
    title: { th: 'Backend, API & State', en: 'Backend, API & State' },
    items: ['Node.js', 'NestJS', 'BFF', 'PostgreSQL', 'SQL', 'REST APIs', 'GraphQL (Apollo)', 'WebSocket / Socket.IO', 'Java (Adobe AEM)', 'Spring Boot', 'Unity 3D', 'C# / C++', 'Zustand', 'Redux', 'TanStack React Query', 'Axios']
  },
  {
    icon: '☁️',
    title: { th: 'Cloud, DevOps, QA & AI', en: 'Cloud, DevOps, QA & AI' },
    items: ['AWS', 'Azure', 'Docker', 'Adobe AEM', 'Jest', 'Git / GitHub', 'Bitbucket / SourceTree', 'Postman', 'Swagger', 'Kibana', 'Jira', 'Confluence', 'Monday / Slack', 'Draw.io', 'Vercel / GitHub Pages', 'AI Tools (Gemini, Continue, LLM)']
  },
  {
    icon: '🎬',
    title: { th: 'ตัดต่อวิดีโอ & ผลิตสื่อ', en: 'Video Editing & Media' },
    items: {
      th: ['Adobe Premiere Pro', 'Adobe After Effects', 'Canva', 'Figma', 'ถ่ายภาพกิจกรรม', 'ออกแบบโปสเตอร์ / แบนเนอร์', 'สื่อประชาสัมพันธ์'],
      en: ['Adobe Premiere Pro', 'Adobe After Effects', 'Canva', 'Figma', 'Event Photography', 'Poster & Banner Design', 'Digital Publicity']
    }
  },
  {
    icon: '🛠️',
    title: { th: 'งานไอที เครือข่าย & ประสานงาน', en: 'IT Support, Network & Ops' },
    items: {
      th: ['ซ่อมบำรุงคอมพิวเตอร์', 'ลง Windows & โปรแกรม', 'วางระบบ Network งานกิจกรรม', 'Google Sheets / Excel', 'จัดทำเอกสาร & รายงาน', 'ประสานงานและกำกับทีม'],
      en: ['PC Repair & Maintenance', 'Windows & Software Setup', 'Event Network Setup', 'Google Sheets / Excel', 'Documentation & Reports', 'Team Coordination']
    }
  }
];

const ACTIVITIES = [
  {
    src: 'assets/images/activity-it-clinic-group.jpg',
    caption: { th: 'โครงการ IT Clinic ชมรมไอที ม.อ. ปัตตานี — บริการซ่อมบำรุงและให้ความรู้ด้านไอที', en: 'IT Clinic Project — IT Club PSU Pattani (PC maintenance & workshops)' }
  },
  {
    src: 'assets/images/activity-rov-esport.jpg',
    caption: { th: 'การแข่งขัน ROV E-Sport จ.ปัตตานี (ร่วมกับ TrueMove H) — ประสานงานและวางระบบเครือข่าย', en: 'Pattani ROV E-Sport Tournament (with TrueMove H) — Event & network lead' }
  },
  {
    src: 'assets/images/activity-it-clinic-team.jpg',
    caption: { th: 'ทีมงาน IT Clinic & Game Zone (HI! ICT) — สนับสนุนระบบและสถานที่ให้คณะ', en: 'IT Clinic & Game Zone operations team supporting faculty events' }
  },
  {
    src: 'assets/images/activity-it-booth.jpg',
    caption: { th: 'บูธให้บริการซ่อมคอมพิวเตอร์ ลง Windows และติดตั้งโปรแกรมหน้างาน', en: 'On-site PC repair, Windows installation & IT support booth' }
  },
  {
    src: 'assets/images/activity-it-club-banner.jpg',
    caption: { th: 'สื่อประชาสัมพันธ์ ชมรมไอที ม.อ. ปัตตานี — งานบริหารทีมและออกแบบสื่อ', en: 'IT Club PSU Pattani recruitment & digital publicity design' }
  }
];

/* 14 Interactive Stops */
const STOPS = [
  // 01: Intro
  {
    id: 'intro',
    zone: 'dawn',
    tabIndex: 0,
    eyebrow: { th: 'QUEST 01 · จุดเริ่มต้นการผจญภัย', en: 'QUEST 01 · THE ADVENTURE BEGINS' },
    headline: { th: 'สวัสดีครับ\nผม ฟัยศรน์ เฮะดือเระ', en: 'Hi, I’m\nFaisorn Hehduereh.' },
    summary: {
      th: 'นักพัฒนาเว็บและแอปพลิเคชันประสบการณ์กว่า 6 ปี (SCB, AIS, 7-Eleven) ควบคู่ทักษะตัดต่อวิดีโอ (Premiere Pro, After Effects, Canva), ซ่อมบำรุงไอที, วางระบบเครือข่าย และประสานงานกิจกรรมในฐานะอดีตประธานชมรมไอที ม.อ. ปัตตานี',
      en: 'Web & Mobile Engineer (6+ yrs across SCB, AIS & CP ALL / 7-Eleven), combined with video production (Premiere Pro, After Effects, Canva), PC maintenance, event networking, and coordination as former IT Club President at PSU Pattani.'
    },
    type: 'profile',
    overviewThumb: 'assets/images/profile.jpg'
  },
  // 02: Skills
  {
    id: 'skills',
    zone: 'dawn',
    tabIndex: 0,
    eyebrow: { th: 'STN 02 · คลังทักษะและเครื่องมือ', en: 'STN 02 · SKILL TOOLKIT' },
    headline: { th: 'ครบเครื่องทั้งโค้ด\nงานสื่อ และงานไอที', en: 'Code, Media &\nIT Operations.' },
    summary: {
      th: 'พร้อมลุยได้ทั้งการพัฒนาเว็บไซต์/แอปมือถือ การจัดการข้อมูลเอกสาร (Google Sheets/Excel) การตัดต่อวิดีโอและออกแบบสื่อ ไปจนถึงการซ่อมคอมพิวเตอร์และวางระบบเครือข่ายหน้างาน',
      en: 'Versatile toolkit spanning full-stack web & mobile development, cloud/Docker/AI workflows, video & graphic design, and on-site IT & network operations.'
    },
    type: 'skills',
    overviewThumb: 'assets/images/alumet-web-2.jpg'
  },
  // 03: Halal Stock
  {
    id: 'halal-stock',
    zone: 'morning',
    tabIndex: 1,
    eyebrow: { th: 'STN 03 · LIVE PWA ON VERCEL', en: 'STN 03 · LIVE PWA ON VERCEL' },
    headline: { th: 'Halal Stock\nTerminal (PWA)', en: 'Halal Stock\nTerminal (PWA)' },
    summary: {
      th: 'เว็บแอปวิเคราะห์หุ้นสหรัฐฯ ตามหลักฮาลาลแบบครบวงจร พัฒนาและ Deploy ใช้งานจริง รองรับทั้งมือถือและเดสก์ท็อป',
      en: 'Mobile-first Progressive Web App for screening and analyzing Shariah-compliant US stocks with technical charts, watchlists, and risk sizing.'
    },
    type: 'project',
    ticketTag: 'LIVE WEB APP · 01/03',
    status: 'VERCEL LIVE',
    liveUrl: 'https://halal-stock-pwa.vercel.app/',
    repoUrl: 'https://github.com/faisol6/halal-stock-pwa',
    tags: ['TypeScript', 'React / PWA', 'Technical Chart', 'Vercel'],
    bullets: {
      th: [
        'โหมดเล่นสั้น (1–5 วัน) คำนวณจุดเข้า จุดตัดขาดทุน และขนาดไม้ตามความเสี่ยงอัตโนมัติ',
        'ระบบ Watchlist, แจ้งเตือนราคาเป้าหมาย และปฏิทินเศรษฐกิจ (FOMC, CPI, ประกาศงบ)',
        'กราฟเทคนิค โซนแนวรับ-แนวต้าน และการตรวจสอบสถานะหุ้นฮาลาล (Zoya / Musaffa)'
      ],
      en: [
        'Short-term swing analyzer with automated risk sizing, stop-loss & profit targets',
        'Custom Watchlist, target price alerts, and macro/earnings economic calendar',
        'Interactive technical chart with support zones and Halal screening integration'
      ]
    },
    images: [
      { src: 'assets/images/halal-stock-1.jpg', caption: { th: 'โหมดเล่นสั้นและแผนคำนวณกำไร/ความเสี่ยง', en: 'Short-term swing analyzer & position calculator' } },
      { src: 'assets/images/halal-stock-2.jpg', caption: { th: 'หน้าหลัก Watchlist แจ้งเตือนราคา และปฏิทินเศรษฐกิจ', en: 'Home dashboard with Watchlist, alerts & economic calendar' } },
      { src: 'assets/images/halal-stock-3.jpg', caption: { th: 'หน้าวิเคราะห์กราฟเทคนิคและโซนแนวรับ-แนวต้าน', en: 'Technical chart view with support zones & entry plan' } }
    ],
    overviewThumb: 'assets/images/halal-stock-1.jpg'
  },
  // 04: Salah App
  {
    id: 'salah-app',
    zone: 'morning',
    tabIndex: 1,
    eyebrow: { th: 'STN 04 · LIVE PWA ON GITHUB PAGES', en: 'STN 04 · LIVE PWA ON GITHUB PAGES' },
    headline: { th: 'Salah App\nเวลาละหมาด & กุรอาน', en: 'Salah App\nPrayer & Quran PWA' },
    summary: {
      th: 'เว็บแอปอิสลามภาษาไทยครบวงจร ตั้งแต่เวลาละหมาดตามพิกัด GPS เข็มทิศกิบลัต อัลกุรอาน 114 ซูเราะฮ์ ปฏิทินฮิจเราะห์ ดุอาอ์ ไปจนถึงคู่มือสอนละหมาด',
      en: 'All-in-one Thai Islamic PWA featuring GPS prayer times, interactive Qibla compass, 114-Surah Quran with Thai translation, Hijri calendar, Duas, and prayer guide.'
    },
    type: 'project',
    ticketTag: 'LIVE WEB APP · 02/03',
    status: 'GITHUB PAGES',
    liveUrl: 'https://faisol6.github.io/salah-app/',
    repoUrl: 'https://github.com/faisol6/salah-app',
    tags: ['TypeScript', 'PWA', 'GPS & Compass', 'ICS Export'],
    bullets: {
      th: [
        'คำนวณเวลาละหมาดอัตโนมัติจาก GPS หรือเลือก 14 จังหวัด พร้อมส่งออกปฏิทิน iPhone (.ics)',
        'เข็มทิศทิศกิบลัตแบบ Interactive แสดงองศาและระยะทางถึงกะอ์บะฮ์',
        'อัลกุรอานครบ 114 ซูเราะฮ์ (อาหรับ-ไทย), ดุอาอ์/ซิกร์ และคู่มือสอนละหมาดทีละขั้น'
      ],
      en: [
        'Automatic GPS prayer times (14 Thai city presets, 11 methods & .ics calendar export)',
        'Interactive Qibla compass displaying live bearing and distance to the Kaaba',
        'Searchable 114 Surahs (Arabic + Thai), Duas/Dhikr, and step-by-step prayer guide'
      ]
    },
    images: [
      { src: 'assets/images/salah-app-1.png', caption: { th: 'หน้าเวลาละหมาดพร้อมนับถอยหลังและพิกัด GPS', en: 'Prayer times dashboard with countdown & GPS' } },
      { src: 'assets/images/salah-app-2.png', caption: { th: 'เข็มทิศทิศกิบลัตพร้อมแสดงระยะทางถึงกะอ์บะฮ์', en: 'Interactive Qibla compass with bearing & distance' } },
      { src: 'assets/images/salah-app-3.png', caption: { th: 'หน้าอัลกุรอานครบ 114 ซูเราะฮ์ พร้อมค้นหาและคำแปลไทย', en: 'Searchable 114-Surah Quran directory with Thai names' } }
    ],
    overviewThumb: 'assets/images/salah-app-1.png'
  },
  // 05: Nativa English App
  {
    id: 'nativa-english',
    zone: 'morning',
    tabIndex: 1,
    eyebrow: { th: 'STN 05 · LIVE OFFLINE PWA', en: 'STN 05 · LIVE OFFLINE PWA' },
    headline: { th: 'Nativa\nไต่ระดับอังกฤษสู่ Native', en: 'Nativa\nNative English PWA' },
    summary: {
      th: 'เว็บแอปฝึกภาษาอังกฤษด้วยตัวเองตั้งแต่ CEFR A1 → C2 พร้อมเสียงเจ้าของภาษา US/UK ระบบทบทวนคำศัพท์ SRS และห้องฝึกเชื่อมเสียง (Connected Speech)',
      en: 'Self-paced English learning PWA from CEFR A1 to C2 with US/UK native audio, 12 lessons, Spaced Repetition vocabulary vault, and an interactive Speaking Lab.'
    },
    type: 'project',
    ticketTag: 'LIVE WEB APP · 03/03',
    status: 'OFFLINE PWA',
    liveUrl: 'https://faisol6.github.io/english-learn-by-myself/',
    repoUrl: 'https://github.com/faisol6/english-learn-by-myself',
    tags: ['TypeScript', 'PWA Offline', 'Speech & Audio', 'SRS Vault'],
    bullets: {
      th: [
        'เส้นทางการเรียน 12 ด่าน (A1–C2) พร้อมแบบทดสอบวัดระดับและสลับสำเนียง US / UK',
        'คลังคำศัพท์และระบบทบทวน SRS พร้อมคำอ่าน IPA เทียบคำพื้นฐานสู่สำนวน Native และฝึกพูดผ่านไมค์',
        'ห้องฝึกพูด Lab ฝึกเชื่อมเสียง (Connected Speech) รองรับการใช้งานแบบออฟไลน์'
      ],
      en: [
        '12 structured lessons (A1–C2) with placement test and US/UK accent switcher',
        'Master Vocabulary & SRS Vault with IPA phonetics, native upgrades & mic practice',
        'Native Speaking Lab for Connected Speech drills with offline-ready PWA support'
      ]
    },
    images: [
      { src: 'assets/images/nativa-1.png', caption: { th: 'หน้าเส้นทางการเรียน A1 → C2 และติดตามเป้าหมายรายวัน', en: 'Learning path (A1 → C2) with daily speaking tracker' } },
      { src: 'assets/images/nativa-2.png', caption: { th: 'คลังคำศัพท์ A1–C2 พร้อมระบบทบทวน SRS และฝึกพูดสด', en: 'Master Vocabulary & SRS Vault with live mic practice' } },
      { src: 'assets/images/nativa-3.png', caption: { th: 'ห้องฝึกพูด Lab ฝึกเชื่อมเสียง (Connected Speech)', en: 'Native Speaking Lab for Connected Speech drills' } }
    ],
    overviewThumb: 'assets/images/nativa-1.png'
  },
  // 06: Enterprise Back-Office Trio
  {
    id: 'enterprise-backoffice',
    zone: 'golden',
    tabIndex: 2,
    eyebrow: { th: 'STN 06 · ENTERPRISE ADMIN PLATFORMS', en: 'STN 06 · ENTERPRISE ADMIN PLATFORMS' },
    headline: { th: 'ระบบหลังบ้านองค์กร\n& แดชบอร์ดวิเคราะห์', en: 'Enterprise Admin\n& Analytics Dashboards' },
    summary: {
      th: 'พัฒนาระบบ Back-Office ขนาดใหญ่ที่ใช้งานจริงทั้งสถานีชาร์จรถยนต์ไฟฟ้า (Q-Charge), เครือข่ายรับซื้อยางพารา (Sritrang) และคลังสินค้าคลินิกหลายสาขา (Absolute Health)',
      en: 'Production enterprise admin systems covering EV charging analytics (Q-Charge), nationwide rubber procurement (Sri Trang), and multi-branch clinic inventory (Absolute Health).'
    },
    type: 'multi-project',
    ticketTag: 'BACK-OFFICE SUITE · 3 SYSTEMS',
    subProjects: [
      {
        label: 'Q-Charge EV',
        title: { th: 'Q-Charge Back-Office (สถานีชาร์จ EV)', en: 'Q-Charge EV Back-Office' },
        desc: { th: 'แดชบอร์ดสถิติการใช้งานสถานีชาร์จแบบ Real-time, ตรวจสอบสลิปโอนเงิน, จัดการสถานีบนแผนที่ และกำหนดสิทธิ์ผู้ใช้', en: 'Real-time EV station analytics, slip verification, map-based station control, and RBAC.' },
        tags: ['React', 'TypeScript', 'Analytics', 'Map'],
        images: [{ src: 'assets/images/qcharge-1.jpg', caption: { th: 'Q-Charge Overview Dashboard แสดงสถิติสมาชิกและสถานีชาร์จ', en: 'Q-Charge Overview Dashboard with real-time station stats' } }]
      },
      {
        label: 'Sritrang',
        title: { th: 'Sritrang Back-Office (Friend Station)', en: 'Sri Trang Back-Office' },
        desc: { th: 'ระบบจัดการเครือข่ายรับซื้อยางพารา กราฟสถิติปริมาณรับซื้อ อัตราค่าขนส่ง และแผนที่ตรวจสอบจุดรับยาง', en: 'Rubber procurement back-office with volume charts, freight rates, and map location verification.' },
        tags: ['React', 'Charts', 'Longdo Map', 'Admin'],
        images: [
          { src: 'assets/images/sritrang-bo-1.jpg', caption: { th: 'แดชบอร์ดภาพรวมปริมาณรับซื้อยางและสถิติสมาชิก', en: 'Rubber procurement volume & member overview dashboard' } },
          { src: 'assets/images/sritrang-bo-2.jpg', caption: { th: 'หน้าตรวจสอบพิกัดแผนที่และรายละเอียดการรับซื้อยาง', en: 'Map pinpointing and rubber transaction verification' } }
        ]
      },
      {
        label: 'Absolute Health',
        title: { th: 'Absolute Health Inventory System', en: 'Absolute Health Inventory' },
        desc: { th: 'ระบบบริหารคลังสินค้าและสต็อกคลินิกหลายสาขา แจ้งเตือนสินค้าใกล้หมด/ใกล้หมดอายุ และจัดการตู้จัดเก็บ', en: 'Multi-branch clinic warehouse system tracking storage containers, low stock, and expiry alerts.' },
        tags: ['React', 'Inventory', 'Multi-Branch'],
        images: [
          { src: 'assets/images/absolute-health-2.jpg', caption: { th: 'แดชบอร์ดภาพรวมสต็อก แจ้งเตือนสินค้าใกล้หมดและใกล้หมดอายุ', en: 'Inventory overview with low-stock and expiration warnings' } },
          { src: 'assets/images/absolute-health-1.jpg', caption: { th: 'หน้าจัดการตู้จัดเก็บสินค้าในคลัง', en: 'Warehouse container management grid' } }
        ]
      }
    ],
    overviewThumb: 'assets/images/qcharge-1.jpg'
  },
  // 07: Alumet Platform Suite
  {
    id: 'alumet-suite',
    zone: 'golden',
    tabIndex: 2,
    eyebrow: { th: 'STN 07 · FULL-SUITE WEB + CMS + CRM', en: 'STN 07 · FULL-SUITE WEB + CMS + CRM' },
    headline: { th: 'Alumet Platform\nWeb · CMS · Kanban CEM', en: 'Alumet Platform\nWeb · CMS · Kanban CEM' },
    summary: {
      th: 'แพลตฟอร์มครบวงจรขององค์กร ประกอบด้วยหน้าเว็บไซต์สินค้า แกลเลอรีไอเดีย ระบบจัดการเนื้อหาหลังบ้าน (CMS) และระบบติดตามลูกค้าแบบ Kanban Board (CEM)',
      en: 'Complete corporate ecosystem pairing a product showcase website with a custom Content Management System (CMS) and a Kanban-style Customer Experience Management (CEM) pipeline.'
    },
    type: 'multi-project',
    ticketTag: 'ALUMET ECOSYSTEM · 3 MODULES',
    subProjects: [
      {
        label: 'CEM (Kanban)',
        title: { th: 'Alumet CEM — Kanban Lead CRM', en: 'Alumet CEM — Kanban CRM' },
        desc: { th: 'บอร์ดติดตามลูกค้าตั้งแต่รับเรื่อง (New Inquiry) ดำเนินการ (Doing) จนปิดการขาย พร้อมรายงานสรุป', en: 'Kanban pipeline tracking customer inquiries from new lead to closed deal with reporting.' },
        tags: ['React', 'Kanban Board', 'CRM'],
        images: [
          { src: 'assets/images/alumet-cem-1.jpg', caption: { th: 'Kanban Board ติดตามสถานะลูกค้าแต่ละขั้นตอน', en: 'Kanban board tracking customer leads' } },
          { src: 'assets/images/alumet-cem-2.jpg', caption: { th: 'หน้ารายละเอียดข้อมูลติดต่อและความต้องการลูกค้า', en: 'Customer contact and requirement detail modal' } }
        ]
      },
      {
        label: 'Web Platform',
        title: { th: 'Alumet Web Platform', en: 'Alumet Corporate Website' },
        desc: { th: 'เว็บไซต์องค์กรและแค็ตตาล็อกชุดประตูหน้าต่างอลูมิเนียม พร้อมระบบประเมินราคาและค้นหาช่างติดตั้ง', en: 'Corporate showcase with inspiration gallery, price estimator, and technician finder.' },
        tags: ['React', 'Next.js', 'Responsive UI'],
        images: [
          { src: 'assets/images/alumet-web-2.jpg', caption: { th: 'แกลเลอรีแสดงผลงานโครงการและ Lightbox', en: 'Project gallery lightbox' } },
          { src: 'assets/images/alumet-web-1.jpg', caption: { th: 'หน้าแรกเว็บไซต์ Alumet Web Platform', en: 'Alumet full homepage layout' } }
        ]
      },
      {
        label: 'CMS',
        title: { th: 'Alumet CMS (ระบบจัดการเนื้อหา)', en: 'Alumet CMS' },
        desc: { th: 'ระบบหลังบ้านสำหรับจัดการคลังสื่อ แบนเนอร์ สินค้า บทความ และตรวจสอบอนุมัติโครงการ', en: 'Admin CMS for media library, banners, articles, products, and approval workflows.' },
        tags: ['React', 'CMS', 'Media Library'],
        images: [
          { src: 'assets/images/alumet-cms-1.jpg', caption: { th: 'ระบบจัดการคลังสื่อ (Media Library)', en: 'Media library manager' } },
          { src: 'assets/images/alumet-cms-2.jpg', caption: { th: 'ตารางจัดการและอนุมัติรายการโครงการ', en: 'Project approval workflow table' } }
        ]
      }
    ],
    overviewThumb: 'assets/images/alumet-cem-1.jpg'
  },
  // 08: Flutter Mobile Apps
  {
    id: 'mobile-apps',
    zone: 'golden',
    tabIndex: 2,
    eyebrow: { th: 'STN 08 · ANDROID & IOS PRODUCTION APPS', en: 'STN 08 · ANDROID & IOS PRODUCTION APPS' },
    headline: { th: 'แอปมือถือข้ามแพลตฟอร์ม\nFlutter & React Native', en: 'Cross-Platform\nMobile Apps (Flutter)' },
    summary: {
      th: 'พัฒนาและปล่อยขึ้นใช้งานจริงทั้ง Android และ iOS ครอบคลุมฟีเจอร์แผนที่ GPS, ใบรับสินค้า QR Code ลายเซ็นดิจิทัล, เช็กค่าฝุ่น AQI, แจ้งซ่อม และสิทธิพิเศษลูกบ้าน',
      en: 'Production Android & iOS applications built with Flutter featuring GPS pinpointing, digital QR receipts with signatures, live AQI monitoring, maintenance requests, and resident services.'
    },
    type: 'multi-project',
    isMobile: true,
    ticketTag: 'MOBILE PRODUCTION · ANDROID & iOS',
    subProjects: [
      {
        label: 'Friend Station (Sritrang)',
        title: { th: 'Friend Station – Sritrang App', en: 'Friend Station – Sri Trang App' },
        desc: { th: 'แอปสำหรับสมาชิกและคนขับรับซื้อยางพารา ออกใบรับสินค้าพร้อม QR Code ลายเซ็น และปักหมุดพิกัด GPS', en: 'Member & driver rubber procurement app with QR digital receipts, signatures, and GPS map.' },
        tags: ['Flutter', 'Dart', 'QR & GPS', 'Android & iOS'],
        images: [
          { src: 'assets/images/sritrang-app-1.jpg', caption: { th: 'หน้าหลักแอป Friend Station Sritrang', en: 'Friend Station home menu & member profile' } },
          { src: 'assets/images/sritrang-app-2.jpg', caption: { th: 'ใบรับสินค้าดิจิทัลพร้อมลายเซ็นและ QR Code', en: 'Digital receipt with e-signature & QR code' } },
          { src: 'assets/images/sritrang-app-3.jpg', caption: { th: 'หน้าปักหมุดพิกัด GPS จุดรับยาง', en: 'GPS map pinpointing screen' } }
        ]
      },
      {
        label: 'Major Lifescape',
        title: { th: 'Major Lifescape – Resident App', en: 'Major Lifescape – Resident App' },
        desc: { th: 'แอปจัดการลูกบ้านในหมู่บ้านและคอนโด เช็กค่าฝุ่น AQI ประกาศนิติฯ แจ้งซ่อม พัสดุ จองส่วนกลาง และสิทธิพิเศษ', en: 'Residential lifestyle app with AQI widget, announcements, repair tickets, parcels, and booking.' },
        tags: ['Flutter', 'Dart', 'Resident App', 'Android & iOS'],
        images: [
          { src: 'assets/images/major-app-1.jpg', caption: { th: 'หน้าหลักแสดงข้อมูลโครงการ ค่า AQI และประกาศสำคัญ', en: 'Home view with AQI status & announcements' } },
          { src: 'assets/images/major-app-2.jpg', caption: { th: 'เมนูบริการลูกบ้านครบวงจร (แจ้งซ่อม พัสดุ จองส่วนกลาง)', en: 'Full resident services menu grid' } }
        ]
      }
    ],
    overviewThumb: 'assets/images/major-app-1.jpg'
  },
  // 09: Unity 3D Game Graduation Project
  {
    id: 'when-i-sleep',
    zone: 'golden',
    tabIndex: 2,
    eyebrow: { th: 'STN 09 · 3D GAME GRADUATION PROJECT', en: 'STN 09 · 3D GAME GRADUATION PROJECT' },
    headline: { th: 'When I Sleep\nเกมผจญภัย 3D (Unity)', en: 'When I Sleep\n3D Game (Unity & C#)' },
    summary: {
      th: 'โปรเจกต์จบระดับปริญญาตรี พัฒนาเกม 3 มิติแนว Platformer / Adventure ด้วย Unity Engine และภาษา C# พร้อมออกแบบด่าน ระบบพลังชีวิต-สตามินา และตัดต่อวิดีโอเทรลเลอร์เอง',
      en: 'University graduation project: a stylized low-poly 3D platformer built in Unity Engine & C# with custom controls, HUD mechanics, and a self-edited YouTube trailer.'
    },
    type: 'video-project',
    ticketTag: 'UNITY 3D · GRADUATION PROJECT',
    status: 'YOUTUBE TRAILER',
    youtubeId: 'I6EHXahvBKU',
    videoUrl: 'https://www.youtube.com/watch?v=I6EHXahvBKU',
    tags: ['Unity 3D', 'C#', '3D Platformer', 'Premiere Pro Trailer'],
    bullets: {
      th: [
        'เขียนสคริปต์ควบคุมตัวละคร ระบบพลังชีวิต สตามินา และระบบเก็บคะแนนด้วย C# บน Unity 3D',
        'ออกแบบฉากสไตล์ Low-Poly และวางจังหวะการเล่นของแต่ละด่าน',
        'ตัดต่อวิดีโอตัวอย่างเกม (Trailer) สำหรับนำเสนอผลงานด้วยตัวเอง'
      ],
      en: [
        'Scripted 3D character movement, health/stamina HUD, and scoring in C# on Unity Engine',
        'Designed stylized low-poly floating-island levels and platforming flow',
        'Edited and produced the promotional game trailer'
      ]
    },
    images: [{ src: 'https://img.youtube.com/vi/I6EHXahvBKU/hqdefault.jpg', caption: { th: 'วิดีโอตัวอย่างเกม "When I Sleep"', en: 'Trailer for "When I Sleep" 3D Game' } }],
    overviewThumb: 'https://img.youtube.com/vi/I6EHXahvBKU/hqdefault.jpg'
  },
  // 10: IT Club President, IT Clinic, ROV E-Sport & Media
  {
    id: 'activities',
    zone: 'twilight',
    tabIndex: 3,
    eyebrow: { th: 'STN 10 · LEADERSHIP · IT · MEDIA · NETWORK', en: 'STN 10 · LEADERSHIP · IT · MEDIA · NETWORK' },
    headline: { th: 'ประธานชมรมไอที\nงานสื่อ & ประสานงาน', en: 'IT Club President,\nMedia & Event Ops.' },
    summary: {
      th: 'ประสบการณ์บริหารทีม ประสานงานคณะ/หน่วยงาน วางระบบเครือข่ายสำหรับงานแข่งขัน ROV E-Sport จ.ปัตตานี (ร่วมกับ TrueMove H), จัดโครงการ IT Clinic ซ่อม-ลง Windows และผลิตสื่อด้วย Premiere Pro, After Effects, Canva',
      en: 'Former President of IT Club PSU Pattani — led teams for campus IT Clinics, coordinated the Pattani ROV E-Sport Tournament (with TrueMove H), engineered stable event networks, and produced videos & graphics.'
    },
    type: 'activities',
    ticketTag: 'IT CLUB PSU PATTANI · 5 PHOTOS',
    overviewThumb: 'assets/images/activity-it-clinic-group.jpg'
  },
  // 11: Experience — SCB & AIS
  {
    id: 'exp-scb-ais',
    zone: 'twilight',
    tabIndex: 3,
    eyebrow: { th: 'STN 11 · ENTERPRISE EXPERIENCE (2024–2026)', en: 'STN 11 · ENTERPRISE EXPERIENCE (2024–2026)' },
    headline: { th: 'ธนาคารไทยพาณิชย์\n& AIS (Full-Stack)', en: 'SCB Bank &\nAIS Telecom.' },
    summary: {
      th: 'ร่วมพัฒนาระบบระดับองค์กรที่มีผู้ใช้งานสูง ทั้งเว็บแอปพลิเคชันภายในกลุ่มธนาคารไทยพาณิชย์ (SCB) และระบบจองสินค้า-สต็อก-Adobe AEM ของ AIS',
      en: 'Delivered high-reliability enterprise web platforms for Siam Commercial Bank (SCB) internal teams and AIS high-traffic e-commerce & Adobe AEM campaigns.'
    },
    type: 'experience',
    ticketTag: 'CAREER LOG · 01/03',
    items: [
      {
        role: { th: 'Senior Frontend Developer (Contract)', en: 'Senior Frontend Developer (Contract)' },
        org: { th: 'ธนาคารไทยพาณิชย์ (SCB)', en: 'Siam Commercial Bank (SCB)' },
        period: 'Jun 2025 – Jun 2026',
        bullets: {
          th: [
            'พัฒนาเว็บแอปพลิเคชันระบบเปิดบัญชีและจัดการบัญชีสำหรับทีมการตลาดและพนักงาน SCB ด้วย Next.js + TypeScript + Zustand',
            'รับผิดชอบงานครบวงจรตั้งแต่แปลง Figma UI, เชื่อมต่อ API, เขียน Unit Test (Jest) และประยุกต์ใช้ AI Tools เร่งความเร็วงาน'
          ],
          en: [
            'Architected internal account opening & management apps using Next.js, TypeScript & Zustand',
            'Owned end-to-end delivery from Figma specs to API integration, Jest testing & AI-assisted workflows'
          ]
        }
      },
      {
        role: { th: 'Full-Stack Developer (Contract)', en: 'Full-Stack Developer (Contract)' },
        org: { th: 'บมจ. แอดวานซ์ อินโฟร์ เซอร์วิส (AIS)', en: 'Advanced Info Service (AIS)' },
        period: 'Oct 2024 – May 2025',
        bullets: {
          th: [
            'พัฒนา Front-end และ Back-end ระบบจองสินค้า จัดการสต็อก และ Checkout บนเว็บไซต์ AIS',
            'สร้าง Reusable React Components บน Adobe AEM ให้ทีมการตลาดสร้างและเผยแพร่หน้าแคมเปญได้เองอย่างรวดเร็ว'
          ],
          en: [
            'Engineered front-end and back-end product booking, real-time inventory, and checkout modules',
            'Built reusable React + TypeScript components on Adobe AEM empowering marketing teams to publish independently'
          ]
        }
      }
    ],
    overviewThumb: 'assets/images/halal-stock-3.jpg'
  },
  // 12: Experience — CP ALL & Nellika
  {
    id: 'exp-cpall-nellika',
    zone: 'twilight',
    tabIndex: 3,
    eyebrow: { th: 'STN 12 · RETAIL & MOBILE (2023–2024)', en: 'STN 12 · RETAIL & MOBILE (2023–2024)' },
    headline: { th: '7-Eleven POS (CP ALL)\n& Nellika Consulting', en: '7-Eleven POS (CP ALL)\n& Nellika Consulting.' },
    summary: {
      th: 'มีส่วนร่วมในโครงการปรับปรุงระบบ POS ร้าน 7-Eleven ทั่วประเทศ (Gosoft ในเครือ CP ALL) และพัฒนา-ปล่อยแอปมือถือ Android/iOS ที่ Nellika Consulting',
      en: 'Modernized nationwide 7-Eleven POS retail platforms at Gosoft (CP ALL) and shipped production React Native & Flutter apps at Nellika Consulting.'
    },
    type: 'experience',
    ticketTag: 'CAREER LOG · 02/03',
    items: [
      {
        role: { th: 'Frontend Developer — Mobile & Web', en: 'Frontend Developer — Mobile & Web' },
        org: { th: 'Nellika Consulting', en: 'Nellika Consulting' },
        period: 'Jul 2024 – Sep 2024',
        bullets: {
          th: [
            'พัฒนาและปรับปรุงแอปมือถือด้วย React Native พร้อมจัดการ Build & Release ขึ้นระบบจริงทั้ง Android และ iOS',
            'ร่วมพัฒนาโปรเจกต์ Flutter และ Next.js เพื่อรักษามาตรฐาน UI ให้สอดคล้องกันข้ามแพลตฟอร์ม'
          ],
          en: [
            'Delivered React Native client apps and managed Android & iOS production releases',
            'Contributed to shared Flutter and Next.js codebases for cross-platform UI consistency'
          ]
        }
      },
      {
        role: { th: 'Full-Stack / Frontend Developer', en: 'Full-Stack / Frontend Developer' },
        org: { th: 'Gosoft (Thailand) — ในเครือ CP ALL (7-Eleven)', en: 'Gosoft (Thailand) — CP ALL Group' },
        period: 'Apr 2023 – Mar 2024',
        bullets: {
          th: [
            'พัฒนา Front-end และ BFF (Node.js) สำหรับแพลตฟอร์มขายหน้าร้าน (POS) ของร้าน 7-Eleven ทั่วประเทศ',
            'ร่วมโครงการ System Modernization ยกระดับระบบสู่ React + TypeScript และทำ Code Review ร่วมกับทีม Mobile'
          ],
          en: [
            'Built front-end & Node.js BFF modules for the nationwide 7-Eleven POS retail platform',
            'Migrated legacy interfaces to modular React + TypeScript and aligned Design System with mobile teams'
          ]
        }
      }
    ],
    overviewThumb: 'assets/images/alumet-cms-1.jpg'
  },
  // 13: Experience — YIM & Education
  {
    id: 'exp-yim-edu',
    zone: 'twilight',
    tabIndex: 3,
    eyebrow: { th: 'STN 13 · FOUNDATION & EDUCATION', en: 'STN 13 · FOUNDATION & EDUCATION' },
    headline: { th: 'YIM Corporation &\nม.สงขลานครินทร์ ปัตตานี', en: 'YIM Corporation &\nPSU Pattani (ICT).' },
    summary: {
      th: 'จุดเริ่มต้นสายงานนักพัฒนาระบบให้ภาครัฐและเอกชนกว่าเกือบ 3 ปีที่ YIM Corporation ต่อยอดจากวุฒิ วท.บ. เทคโนโลยีสารสนเทศและการสื่อสาร (ICT) ม.อ. ปัตตานี เกรดเฉลี่ย 3.23',
      en: 'Nearly 3 years delivering public and private sector web/mobile systems at YIM Corporation, built on a B.Sc. in ICT from Prince of Songkla University Pattani (GPAX 3.23).'
    },
    type: 'experience',
    ticketTag: 'CAREER & EDUCATION · 03/03',
    items: [
      {
        role: { th: 'Mobile & Web Developer', en: 'Mobile & Web Developer' },
        org: { th: 'YIM Corporation', en: 'YIM Corporation' },
        period: 'Jun 2020 – Feb 2023',
        bullets: {
          th: [
            'พัฒนาแอปมือถือ (Flutter, React Native) และระบบจัดการข้อมูล (React, Next.js) ให้ลูกค้าองค์กร (Q-Charge, Sritrang, Alumet, Major, Absolute Health)',
            'จัดทำเอกสารระบบ ประสานงานเก็บความต้องการจากหน่วยงานผู้ใช้ และส่งมอบงานตามแผน'
          ],
          en: [
            'Built full-cycle Flutter/React Native apps and React/Next.js enterprise portals for multiple clients',
            'Gathered requirements, documented systems, and delivered REST/GraphQL integrations on schedule'
          ]
        }
      },
      {
        role: { th: 'วิทยาศาสตรบัณฑิต (วท.บ.) เทคโนโลยีสารสนเทศและการสื่อสาร (ICT)', en: 'B.Sc. Information & Communication Technology (ICT)' },
        org: { th: 'คณะวิทยาการสื่อสาร มหาวิทยาลัยสงขลานครินทร์ วิทยาเขตปัตตานี', en: 'Faculty of Communication Sciences, Prince of Songkla University' },
        period: 'GPAX 3.23 · 2020',
        bullets: {
          th: [
            'สำเร็จการศึกษา พ.ศ. 2563 (เกรดเฉลี่ยสะสม 3.23) · โปรเจกต์จบเกม 3D "When I Sleep" (Unity & C#)',
            'ดำรงตำแหน่งประธานชมรมไอที ม.อ. ปัตตานี จัดโครงการ IT Clinic และการแข่งขัน E-Sport ระดับจังหวัด'
          ],
          en: [
            'Graduated 2020 with GPAX 3.23 · 3D Game Graduation Project "When I Sleep" (Unity & C#)',
            'Served as President of IT Club PSU Pattani organizing IT Clinics & regional E-Sport events'
          ]
        }
      }
    ],
    overviewThumb: 'assets/images/sritrang-bo-1.jpg'
  },
  // 14: Final Contact & Dragon Boss
  {
    id: 'contact',
    zone: 'night',
    tabIndex: 4,
    eyebrow: { th: 'QUEST 14 · FINAL BOSS · DRAGON’S LAIR', en: 'QUEST 14 · FINAL BOSS · DRAGON’S LAIR' },
    headline: { th: 'ถึงปราสาทมังกรแล้ว!\nมาเริ่มภารกิจร่วมกัน', en: 'Dragon’s Lair Reached!\nLet’s Connect.' },
    summary: {
      th: 'ขอบคุณที่ควบม้าผจญภัยชมผลงานจนถึงปราสาทมังกรครับ! ลองคลิกปุ่ม "ปราบมังกร" ด้านล่าง หรือเลือกติดต่อและดาวน์โหลดเรซูเม่ฉบับที่ตรงกับตำแหน่งงานของคุณได้ทันทีทั้ง 3 ฉบับ',
      en: 'Thank you for riding all the way to the Dragon’s Lair! Click the Dragon to complete the quest, reach out directly, or download any of my 3 tailored resumes.'
    },
    type: 'contact',
    ticketTag: 'VICTORY TERMINAL · ONLINE',
    overviewThumb: 'assets/images/salah-app-2.png'
  }
];

/* ==========================================================
   STATE & AUDIO SYNTHESIZER (Zero External Audio Files)
   ========================================================== */
let lang = 'th';
let currentStop = 0;
let subTabState = {};
let isAutoPlaying = false;
let autoPlayTimer = null;
let soundEnabled = false;
let wheelLocked = false;
let warpTimer = null;
let dragonSlain = false;
let audioCtx = null;

function t(obj) {
  if (!obj) return '';
  return typeof obj === 'string' ? obj : obj[lang] || obj.th;
}

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.08, delay = 0) {
  if (!soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

function playStationChime() {
  playTone(587.33, 0.16, 'triangle', 0.06, 0);
  playTone(880.0, 0.24, 'triangle', 0.06, 0.09);
}

function playZoneChime() {
  playTone(523.25, 0.15, 'sine', 0.07, 0);
  playTone(659.25, 0.15, 'sine', 0.07, 0.09);
  playTone(783.99, 0.28, 'sine', 0.07, 0.18);
}

function playKnightFanfare() {
  if (!soundEnabled) return;
  playTone(523.25, 0.12, 'triangle', 0.07, 0);
  playTone(659.25, 0.12, 'triangle', 0.07, 0.09);
  playTone(783.99, 0.14, 'triangle', 0.07, 0.18);
  playTone(1046.5, 0.34, 'triangle', 0.08, 0.28);
}

/* ==========================================================
   STARS GENERATOR
   ========================================================== */
function buildStars() {
  const layer = document.getElementById('starsLayer');
  let html = '';
  for (let i = 0; i < 48; i++) {
    const x = (i * 37.3) % 98;
    const y = (i * 23.7) % 90;
    const size = (i % 3) + 2;
    const delay = ((i * 0.37) % 3).toFixed(2);
    html += `<span class="star" style="left:${x}%;top:${y}%;width:${size}px;height:${size}px;animation-delay:${delay}s"></span>`;
  }
  layer.innerHTML = html;
}

/* ==========================================================
   HUD & STATIC LABELS
   ========================================================== */
function applyUIText() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (UI_TEXT[lang][key]) el.textContent = UI_TEXT[lang][key];
  });
  document.querySelectorAll('.lang-chip').forEach((c) => {
    c.classList.toggle('active', c.dataset.lang === lang);
  });
  document.getElementById('playLabel').textContent = isAutoPlaying
    ? UI_TEXT[lang].btnPause
    : UI_TEXT[lang].btnPlay;
  document.getElementById('knightSpeech').textContent = UI_TEXT[lang].honkMsg;
  document.getElementById('dragonSpeech').textContent = dragonSlain
    ? UI_TEXT[lang].dragonSlain
    : UI_TEXT[lang].dragonRoar;
}

function renderProgressSegments() {
  const wrap = document.getElementById('progressSegments');
  wrap.innerHTML = STOPS.map(
    (s, idx) =>
      `<button type="button" class="seg-dot ${idx === currentStop ? 'active' : idx < currentStop ? 'visited' : ''}" data-jump="${idx}" title="${String(idx + 1).padStart(2, '0')} · ${t(s.headline).replace('\n', ' ')}"></button>`
  ).join('');
  wrap.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => goToStop(Number(btn.dataset.jump)));
  });
}

/* ==========================================================
   RENDER CURRENT STOP
   ========================================================== */
function renderStop(animate = false) {
  const stop = STOPS[currentStop];
  const prevZone = document.body.getAttribute('data-zone');
  const zoneChanged = prevZone !== stop.zone;

  document.body.setAttribute('data-zone', stop.zone);

  // Zone warp flash if changing zone
  if (animate && zoneChanged) {
    const warp = document.getElementById('warpOverlay');
    document.getElementById('warpBadge').textContent = ZONES[stop.zone].warp;
    warp.classList.add('active');
    clearTimeout(warpTimer);
    warpTimer = setTimeout(() => warp.classList.remove('active'), 520);
    playZoneChime();
  } else if (animate) {
    playStationChime();
  }

  // Update HUD counters & active tab
  const counterStr = `${String(currentStop + 1).padStart(2, '0')} / ${STOPS.length}`;
  document.getElementById('stopCounter').textContent = counterStr;
  document.getElementById('mobStepPill').textContent = counterStr;
  document.getElementById('zoneLabel').textContent = ZONES[stop.zone][lang];
  document.getElementById('prevStopBtn').disabled = currentStop === 0;
  document.getElementById('nextStopBtn').disabled = currentStop === STOPS.length - 1;
  document.getElementById('mobPrevBtn').disabled = currentStop === 0;
  document.getElementById('mobNextBtn').disabled = currentStop === STOPS.length - 1;

  document.querySelectorAll('.zone-tab').forEach((tab, idx) => {
    tab.classList.toggle('active', idx === stop.tabIndex);
  });

  renderProgressSegments();

  // Move Parallax & Galloping Knight
  const ratio = currentStop / (STOPS.length - 1);
  document.getElementById('bandFar').style.transform = `translateX(${-Math.round(ratio * 900)}px)`;
  document.getElementById('bandMid').style.transform = `translateX(${-Math.round(ratio * 1350)}px)`;
  document.getElementById('railSleepers').style.backgroundPosition = `${-Math.round(ratio * 1800)}px 0`;

  const knightEl = document.getElementById('knightRider');
  const isMobile = window.innerWidth <= 720;
  const isStacked = window.innerWidth <= 1080;
  const knightLeft = isMobile ? 3 + ratio * 34 : 5 + ratio * 57; // smooth gallop right up to face the Dragon
  knightEl.style.left = `${knightLeft}%`;
  if (isStacked && animate) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  if (animate) {
    knightEl.classList.add('charging');
    setTimeout(() => knightEl.classList.remove('charging'), 450);
  }

  // Hide scroll sign after stop 0
  document.getElementById('trackSign').classList.toggle('hidden', currentStop > 0);

  // Swap stage content smoothly
  const stage = document.getElementById('stageContent');
  const populate = () => {
    document.getElementById('stationEyebrow').textContent = t(stop.eyebrow);
    document.getElementById('stationHeadline').innerHTML = t(stop.headline).replace(/\n/g, '<br>');
    document.getElementById('stationSummary').textContent = t(stop.summary);
    renderLeftQuickActions(stop);
    renderTicketCard(stop);
  };

  if (animate) {
    stage.classList.add('switching');
    setTimeout(() => {
      populate();
      stage.classList.remove('switching');
    }, 170);
  } else {
    populate();
  }
}

function renderLeftQuickActions(stop) {
  const box = document.getElementById('stationQuickActions');
  if (stop.type === 'profile') {
    box.innerHTML = `
      <button type="button" class="t-btn t-btn-primary" id="btnStartRide">⚔️ ${lang === 'th' ? 'ควบม้าออกผจญภัย →' : 'Begin the Quest →'}</button>
      <button type="button" class="t-btn" id="btnOpenResumeModal">📄 ${UI_TEXT[lang].btnResumePack}</button>
      <a href="https://github.com/faisol6" target="_blank" rel="noopener" class="t-btn">GitHub ↗</a>
    `;
    document.getElementById('btnStartRide').addEventListener('click', () => goToStop(2));
    document.getElementById('btnOpenResumeModal').addEventListener('click', openResumeModal);
  } else if (stop.type === 'skills') {
    box.innerHTML = `<button type="button" class="t-btn t-btn-primary" id="btnLeftSkills">${UI_TEXT[lang].btnAllSkills}</button>`;
    document.getElementById('btnLeftSkills').addEventListener('click', openAllSkillsModal);
  } else if (stop.liveUrl) {
    box.innerHTML = `
      <a href="${stop.liveUrl}" target="_blank" rel="noopener" class="t-btn t-btn-primary">${UI_TEXT[lang].btnOpenApp}</a>
      <a href="${stop.repoUrl}" target="_blank" rel="noopener" class="t-btn">${UI_TEXT[lang].btnGitHub}</a>
    `;
  } else if (stop.youtubeId) {
    box.innerHTML = `
      <button type="button" class="t-btn t-btn-primary" id="btnLeftPlayYT">${UI_TEXT[lang].btnPlayTrailer}</button>
      <a href="${stop.videoUrl}" target="_blank" rel="noopener" class="t-btn">${UI_TEXT[lang].btnWatchYT}</a>
    `;
    document.getElementById('btnLeftPlayYT').addEventListener('click', () => openProjectModal(stop));
  } else if (stop.type === 'activities') {
    box.innerHTML = `
      <a href="https://www.facebook.com/it.psupattani/photos" target="_blank" rel="noopener" class="t-btn">
        ${lang === 'th' ? 'เพจชมรมไอที ม.อ. ปัตตานี ↗' : 'IT Club PSU Pattani Page ↗'}
      </a>
    `;
  } else if (stop.type === 'contact') {
    box.innerHTML = `
      <button type="button" class="t-btn t-btn-primary" id="btnSlayDragon">${dragonSlain ? (lang === 'th' ? '🏆 ปราบมังกรสำเร็จแล้ว!' : '🏆 Dragon Defeated!') : (lang === 'th' ? '⚔️ โจมตีปราบมังกร!' : '⚔️ Slay the Dragon!')}</button>
      <button type="button" class="t-btn" id="btnReplayJourney">↺ ${lang === 'th' ? 'เริ่มผจญภัยใหม่' : 'Replay Quest'}</button>
    `;
    document.getElementById('btnSlayDragon').addEventListener('click', triggerDragonBattle);
    document.getElementById('btnReplayJourney').addEventListener('click', () => {
      dragonSlain = false;
      document.getElementById('bossDragon').classList.remove('slain');
      applyUIText();
      goToStop(0);
    });
  } else {
    box.innerHTML = '';
  }
}

function renderTicketCard(stop) {
  const card = document.getElementById('ticketCard');

  if (stop.type === 'profile') {
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">🛡️ HERO DOSSIER · FAISORN HEHDUEREH</span>
        <span class="ticket-status">LVL 06</span>
      </div>
      <div class="ticket-body">
        <div class="profile-ticket-grid">
          <div class="profile-avatar-frame">
            <img src="assets/images/profile.jpg" alt="นายฟัยศรน์ เฮะดือเระ" />
          </div>
          <div class="profile-ticket-info">
            <h2>${lang === 'th' ? 'นายฟัยศรน์ เฮะดือเระ' : 'Faisorn Hehduereh'}</h2>
            <div class="profile-en-sub">${lang === 'th' ? 'Web & Mobile Developer · IT & Media' : 'Web & Mobile Developer · IT & Media'}</div>
            <div style="font-size:13px;color:#4a635b;">
              📍 ${lang === 'th' ? 'ยะลา / ปัตตานี · วท.บ. ICT ม.อ. ปัตตานี' : 'Yala / Pattani · B.Sc. ICT, PSU Pattani'}
            </div>
            <div class="profile-metrics">
              <div class="metric-box"><strong>6+ ${lang === 'th' ? 'ปี' : 'Yrs'}</strong><span>${lang === 'th' ? 'ประสบการณ์' : 'Experience'}</span></div>
              <div class="metric-box"><strong>12+</strong><span>${lang === 'th' ? 'ผลงานจริง' : 'Projects'}</span></div>
              <div class="metric-box"><strong>3.23</strong><span>GPAX</span></div>
            </div>
          </div>
        </div>
        <div class="chip-list">
          <span class="chip">React / Next.js</span>
          <span class="chip">Flutter / RN</span>
          <span class="chip">Node.js / Docker</span>
          <span class="chip">Premiere Pro / AE</span>
          <span class="chip">Canva</span>
          <span class="chip thai-chip">${lang === 'th' ? 'ประธานชมรมไอที' : 'IT Club President'}</span>
        </div>
      </div>
    `;
    return;
  }

  if (stop.type === 'skills') {
    const preview = SKILL_GROUPS.slice(0, 4);
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">🧰 SKILL INVENTORY · 06 GROUPS</span>
        <span class="ticket-status">FULL TOOLKIT</span>
      </div>
      <div class="ticket-body">
        <div class="skill-preview-grid">
          ${preview
            .map((g) => {
              const list = Array.isArray(g.items) ? g.items : g.items[lang];
              return `
              <div class="skill-mini-box">
                <h4><span>${g.icon}</span> ${t(g.title)}</h4>
                <div class="chip-list" style="margin:0;">
                  ${list.slice(0, 5).map((item) => `<span class="chip">${item}</span>`).join('')}
                  ${list.length > 5 ? `<span class="chip">+${list.length - 5}</span>` : ''}
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
        <div class="t-btn-row">
          <button type="button" class="t-btn t-btn-dark" id="openSkillsModalBtn">${UI_TEXT[lang].btnAllSkills} (Premiere, AE, IT, Network &amp; AI) →</button>
        </div>
      </div>
    `;
    document.getElementById('openSkillsModalBtn').addEventListener('click', openAllSkillsModal);
    return;
  }

  if (stop.type === 'project' || stop.type === 'video-project') {
    const isVideo = Boolean(stop.youtubeId);
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">🚆 ${stop.ticketTag}</span>
        <span class="ticket-status">${stop.status}</span>
      </div>
      <div class="ticket-body">
        <div class="ticket-media-box" id="openProjMedia">
          <img src="${stop.images[0].src}" alt="${t(stop.headline)}" />
          ${isVideo ? `<div class="play-badge-center"><span>▶</span></div>` : ''}
          <span class="media-badge-corner">${isVideo ? '▶ YOUTUBE' : `🖼️ ${stop.images.length} ${lang === 'th' ? 'ภาพ' : 'PHOTOS'}`}</span>
        </div>
        <ul class="bullet-list">
          ${stop.bullets[lang].map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <div class="chip-list">
          ${stop.tags.map((tag) => `<span class="chip">${tag}</span>`).join('')}
        </div>
        <div class="t-btn-row">
          <button type="button" class="t-btn t-btn-dark" id="openProjModalBtn">
            ${isVideo ? UI_TEXT[lang].btnPlayTrailer : `${UI_TEXT[lang].btnGallery} (${stop.images.length})`}
          </button>
          ${stop.liveUrl ? `<a href="${stop.liveUrl}" target="_blank" rel="noopener" class="t-btn t-btn-primary">${UI_TEXT[lang].btnOpenApp}</a>` : ''}
        </div>
      </div>
    `;
    document.getElementById('openProjMedia').addEventListener('click', () => openProjectModal(stop));
    document.getElementById('openProjModalBtn').addEventListener('click', () => openProjectModal(stop));
    return;
  }

  if (stop.type === 'multi-project') {
    const activeIdx = subTabState[stop.id] || 0;
    const sub = stop.subProjects[activeIdx];
    const mediaHtml = stop.isMobile
      ? `<div class="ticket-media-box mobile-showcase" id="openSubMedia">
          ${sub.images.slice(0, 2).map((img) => `<img src="${img.src}" alt="${t(sub.title)}" />`).join('')}
          <span class="media-badge-corner">🖼️ ${sub.images.length} ${lang === 'th' ? 'ภาพ' : 'PHOTOS'}</span>
        </div>`
      : `<div class="ticket-media-box" id="openSubMedia">
          <img src="${sub.images[0].src}" alt="${t(sub.title)}" />
          <span class="media-badge-corner">🖼️ ${sub.images.length} ${lang === 'th' ? 'ภาพ' : 'PHOTOS'}</span>
        </div>`;

    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">🏢 ${stop.ticketTag}</span>
        <span class="ticket-status">${activeIdx + 1} / ${stop.subProjects.length}</span>
      </div>
      <div class="ticket-body">
        <div class="sub-tabs" id="subTabsWrap">
          ${stop.subProjects
            .map((p, i) => `<button type="button" class="sub-tab-btn ${i === activeIdx ? 'active' : ''}" data-sub-idx="${i}">${p.label}</button>`)
            .join('')}
        </div>
        ${mediaHtml}
        <h3 style="margin:0 0 6px;font-size:17px;">${t(sub.title)}</h3>
        <p style="margin:0 0 10px;font-size:13.5px;color:#3d584f;">${t(sub.desc)}</p>
        <div class="chip-list">
          ${sub.tags.map((tag) => `<span class="chip">${tag}</span>`).join('')}
        </div>
        <div class="t-btn-row">
          <button type="button" class="t-btn t-btn-dark" id="openSubModalBtn">${UI_TEXT[lang].btnGallery} (${sub.images.length}) →</button>
        </div>
      </div>
    `;

    card.querySelectorAll('[data-sub-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        subTabState[stop.id] = Number(btn.dataset.subIdx);
        renderTicketCard(stop);
      });
    });
    const openSub = () =>
      openGalleryModal({
        kicker: stop.ticketTag,
        title: t(sub.title),
        desc: t(sub.desc),
        tags: sub.tags,
        images: sub.images
      });
    document.getElementById('openSubMedia').addEventListener('click', openSub);
    document.getElementById('openSubModalBtn').addEventListener('click', openSub);
    return;
  }

  if (stop.type === 'activities') {
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">🎬 ${stop.ticketTag}</span>
        <span class="ticket-status">PSU PATTANI</span>
      </div>
      <div class="ticket-body">
        <div class="act-mosaic">
          ${ACTIVITIES.slice(0, 3)
            .map(
              (a, i) => `
            <div class="act-tile" data-act-idx="${i}">
              <img src="${a.src}" alt="${t(a.caption)}" />
            </div>
          `
            )
            .join('')}
        </div>
        <ul class="bullet-list">
          <li><strong>${lang === 'th' ? 'ผลิตสื่อ & วิดีโอ:' : 'Media & Video:'}</strong> Adobe Premiere Pro, After Effects, Canva &amp; ${lang === 'th' ? 'ถ่ายภาพกิจกรรม' : 'Event photography'}</li>
          <li><strong>${lang === 'th' ? 'IT Clinic & ซัพพอร์ต:' : 'IT Clinic & Support:'}</strong> ${lang === 'th' ? 'ซ่อมบำรุงคอมพิวเตอร์ ลง Windows และติดตั้งโปรแกรม' : 'PC repair, Windows & software setup'}</li>
          <li><strong>${lang === 'th' ? 'ประสานงาน & Network:' : 'Events & Networking:'}</strong> ${lang === 'th' ? 'กำกับทีมจัดแข่ง ROV E-Sport ปัตตานี (TrueMove H) และวางระบบเน็ตเวิร์กให้คณะต่างๆ' : 'Led Pattani ROV E-Sport (TrueMove H) & faculty event network setup'}</li>
        </ul>
        <div class="t-btn-row">
          <button type="button" class="t-btn t-btn-dark" id="openActGalleryBtn">${UI_TEXT[lang].btnGallery} (${ACTIVITIES.length}) →</button>
        </div>
      </div>
    `;
    const openAct = (idx = 0) =>
      openGalleryModal(
        {
          kicker: 'IT CLUB PSU PATTANI · LEADERSHIP & MEDIA',
          title: lang === 'th' ? 'ภาพกิจกรรม ชมรมไอที ม.อ. ปัตตานี & ROV E-Sport' : 'IT Club PSU Pattani & ROV E-Sport Activities',
          desc: t(stop.summary),
          tags: ['IT Club President', 'Premiere Pro', 'After Effects', 'Canva', 'IT Clinic', 'Event Network'],
          images: ACTIVITIES
        },
        idx
      );
    card.querySelectorAll('[data-act-idx]').forEach((el) => {
      el.addEventListener('click', () => openAct(Number(el.dataset.actIdx)));
    });
    document.getElementById('openActGalleryBtn').addEventListener('click', () => openAct(0));
    return;
  }

  if (stop.type === 'experience') {
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">💼 ${stop.ticketTag}</span>
        <span class="ticket-status">6+ YEARS</span>
      </div>
      <div class="ticket-body">
        <div class="exp-stack">
          ${stop.items
            .map(
              (item) => `
            <div class="exp-mini-item">
              <div class="exp-mini-top">
                <strong>${t(item.role)}</strong>
                <span class="exp-mini-period">${item.period}</span>
              </div>
              <div class="exp-mini-org">${t(item.org)}</div>
              <ul class="bullet-list" style="margin-bottom:0;">
                ${item.bullets[lang].map((b) => `<li>${b}</li>`).join('')}
              </ul>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
    return;
  }

  if (stop.type === 'contact') {
    card.innerHTML = `
      <div class="ticket-head">
        <span class="ticket-head-left">📡 ${stop.ticketTag}</span>
        <span class="ticket-status">READY</span>
      </div>
      <div class="ticket-body">
        <div class="card-section-label">
          <span>📞 ${lang === 'th' ? 'ช่องทางติดต่อ' : 'Contact Channels'}</span>
          <small>DIRECT CONTACT</small>
        </div>
        <div class="contact-rows">
          <div class="contact-line">
            <div><strong>PHONE</strong> <a href="tel:0624370537">062-437-0537</a></div>
            <button type="button" class="t-btn" style="padding:4px 10px;font-size:12px;" data-copy="062-437-0537">${UI_TEXT[lang].btnCopy}</button>
          </div>
          <div class="contact-line">
            <div><strong>EMAIL</strong> <a href="mailto:faisorn6@gmail.com">faisorn6@gmail.com</a></div>
            <button type="button" class="t-btn" style="padding:4px 10px;font-size:12px;" data-copy="faisorn6@gmail.com">${UI_TEXT[lang].btnCopy}</button>
          </div>
          <div class="contact-line">
            <div><strong>GITHUB</strong> <a href="https://github.com/faisol6" target="_blank" rel="noopener">github.com/faisol6 ↗</a></div>
            <span style="font-size:12px;color:#546e66;">LINE: faisol6</span>
          </div>
        </div>
        <div class="card-section-label">
          <span>📄 ${lang === 'th' ? 'ดาวน์โหลดเรซูเม่ (Download Resume)' : 'Download Resume (PDF)'}</span>
          <small>3 EDITIONS · PDF</small>
        </div>
        <div class="resume-pack-grid">
          ${RESUMES.map(
            (r) => `
            <a href="${r.href}" target="_blank" rel="noopener" class="resume-pack-link">
              <div style="display:flex;align-items:center;gap:10px;">
                <span style="font-size:20px;">${r.icon}</span>
                <div>
                  <strong>${t(r.title)}</strong>
                  <small>${t(r.sub)}</small>
                </div>
              </div>
              <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--accent);">PDF ↗</span>
            </a>
          `
          ).join('')}
        </div>
      </div>
    `;
    card.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy));
    });
  }
}

/* ==========================================================
   MODALS (GALLERY, VIDEO, ALL SKILLS, RESUME PACK)
   ========================================================== */
const modal = document.getElementById('detailModal');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalMediaWrap = document.getElementById('modalMediaWrap');
const modalStage = document.getElementById('modalStage');
const modalCaptionBar = document.getElementById('modalCaptionBar');
const modalCaption = document.getElementById('modalCaption');
const modalCounter = document.getElementById('modalCounter');
const modalThumbs = document.getElementById('modalThumbs');
const modalBody = document.getElementById('modalBody');
const galleryPrev = document.getElementById('galleryPrev');
const galleryNext = document.getElementById('galleryNext');

let activeImages = [];
let activeImgIndex = 0;

function openModalShell(kicker, title) {
  stopAutoPlay();
  modalKicker.textContent = kicker;
  modalTitle.textContent = title;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modalStage.innerHTML = '';
}

function openProjectModal(stop) {
  if (stop.youtubeId) {
    openModalShell(stop.ticketTag, t(stop.headline).replace('\n', ' '));
    modalMediaWrap.classList.remove('hidden');
    galleryPrev.classList.add('hidden');
    galleryNext.classList.add('hidden');
    modalStage.innerHTML = `<iframe src="https://www.youtube.com/embed/${stop.youtubeId}?rel=0" title="${t(stop.headline)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    modalCaptionBar.style.display = 'flex';
    modalCaption.textContent = t(stop.images[0].caption);
    modalCounter.textContent = 'YouTube';
    modalThumbs.innerHTML = '';
    modalBody.innerHTML = `
      <p style="margin:0 0 12px;font-size:14.5px;color:#3d584f;">${t(stop.summary)}</p>
      <div class="chip-list">${stop.tags.map((tg) => `<span class="chip">${tg}</span>`).join('')}</div>
      <div class="t-btn-row"><a href="${stop.videoUrl}" target="_blank" rel="noopener" class="t-btn t-btn-primary">${UI_TEXT[lang].btnWatchYT}</a></div>
    `;
    return;
  }

  openGalleryModal({
    kicker: stop.ticketTag,
    title: t(stop.headline).replace('\n', ' '),
    desc: t(stop.summary),
    tags: stop.tags,
    liveUrl: stop.liveUrl,
    repoUrl: stop.repoUrl,
    images: stop.images
  });
}

function openGalleryModal(data, startIdx = 0) {
  openModalShell(data.kicker || '', data.title);
  activeImages = data.images || [];
  activeImgIndex = startIdx;
  modalMediaWrap.classList.remove('hidden');
  modalCaptionBar.style.display = 'flex';
  renderGallerySlide();

  let links = '';
  if (data.liveUrl) links += `<a href="${data.liveUrl}" target="_blank" rel="noopener" class="t-btn t-btn-primary">${UI_TEXT[lang].btnOpenApp}</a>`;
  if (data.repoUrl) links += `<a href="${data.repoUrl}" target="_blank" rel="noopener" class="t-btn">${UI_TEXT[lang].btnGitHub}</a>`;

  modalBody.innerHTML = `
    <p style="margin:0 0 12px;font-size:14.5px;color:#3d584f;">${data.desc || ''}</p>
    <div class="chip-list">${(data.tags || []).map((tg) => `<span class="chip">${tg}</span>`).join('')}</div>
    ${links ? `<div class="t-btn-row">${links}</div>` : ''}
  `;
}

function renderGallerySlide() {
  const current = activeImages[activeImgIndex];
  if (!current) return;
  modalStage.innerHTML = `<img src="${current.src}" alt="${t(current.caption)}" />`;
  modalCaption.textContent = t(current.caption);
  modalCounter.textContent = `${activeImgIndex + 1} / ${activeImages.length}`;
  const single = activeImages.length <= 1;
  galleryPrev.classList.toggle('hidden', single);
  galleryNext.classList.toggle('hidden', single);
  modalThumbs.innerHTML = single
    ? ''
    : activeImages
        .map(
          (img, i) => `
      <button type="button" class="m-thumb ${i === activeImgIndex ? 'active' : ''}" data-ti="${i}">
        <img src="${img.src}" alt="" />
      </button>
    `
        )
        .join('');
  modalThumbs.querySelectorAll('[data-ti]').forEach((b) => {
    b.addEventListener('click', () => {
      activeImgIndex = Number(b.dataset.ti);
      renderGallerySlide();
    });
  });
}

function openAllSkillsModal() {
  openModalShell('SKILL INVENTORY · 06 GROUPS', lang === 'th' ? 'ทักษะความสามารถและเครื่องมือทั้งหมด' : 'Complete Skills & Toolkit');
  modalMediaWrap.classList.add('hidden');
  modalCaptionBar.style.display = 'none';
  modalThumbs.innerHTML = '';
  modalBody.innerHTML = `
    <div class="full-skills-grid">
      ${SKILL_GROUPS.map((g) => {
        const list = Array.isArray(g.items) ? g.items : g.items[lang];
        return `
        <div class="full-skill-card">
          <h4>${g.icon} ${t(g.title)}</h4>
          <div class="chip-list" style="margin:0;">
            ${list.map((item) => `<span class="chip thai-chip">${item}</span>`).join('')}
          </div>
        </div>
      `;
      }).join('')}
    </div>
  `;
}

function openResumeModal() {
  openModalShell('DOCUMENTS · 3 RESUME EDITIONS', lang === 'th' ? 'เลือกดาวน์โหลดเรซูเม่ตามประเภทงาน (PDF)' : 'Choose Resume Edition (PDF)');
  modalMediaWrap.classList.add('hidden');
  modalCaptionBar.style.display = 'none';
  modalThumbs.innerHTML = '';
  modalBody.innerHTML = `
    <div class="resume-pack-grid">
      ${RESUMES.map(
        (r) => `
        <a href="${r.href}" target="_blank" rel="noopener" class="resume-pack-link">
          <div style="display:flex;align-items:center;gap:12px;">
            <span style="font-size:24px;">${r.icon}</span>
            <div>
              <strong>${t(r.title)}</strong>
              <small>${t(r.sub)}</small>
            </div>
          </div>
          <span style="font-family:var(--font-mono);font-weight:700;color:var(--accent);">PDF ↗</span>
        </a>
      `
      ).join('')}
    </div>
  `;
}

galleryPrev.addEventListener('click', () => {
  activeImgIndex = (activeImgIndex - 1 + activeImages.length) % activeImages.length;
  renderGallerySlide();
});
galleryNext.addEventListener('click', () => {
  activeImgIndex = (activeImgIndex + 1) % activeImages.length;
  renderGallerySlide();
});
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

/* ==========================================================
   OVERVIEW MODE (SCANNABLE GRID FOR HR)
   ========================================================== */
const overviewDrawer = document.getElementById('overviewDrawer');
const overviewToggleBtn = document.getElementById('overviewToggleBtn');

function renderOverview() {
  const grid = document.getElementById('overviewGrid');
  grid.innerHTML = STOPS.map(
    (s, idx) => `
    <article class="ov-card" data-ov-jump="${idx}">
      <div class="ov-thumb ${s.id === 'intro' ? 'portrait-thumb' : ''}">
        <img src="${s.overviewThumb}" alt="${t(s.headline)}" loading="lazy" />
      </div>
      <div class="ov-body">
        <span class="ov-stop-tag">STN ${String(idx + 1).padStart(2, '0')} · ${s.zone.toUpperCase()}</span>
        <h3>${t(s.headline).replace('\n', ' ')}</h3>
        <p>${t(s.summary)}</p>
      </div>
    </article>
  `
  ).join('');
  grid.querySelectorAll('[data-ov-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      toggleOverview(false);
      goToStop(Number(card.dataset.ovJump));
    });
  });
}

function toggleOverview(forceState) {
  const open = forceState !== undefined ? forceState : !overviewDrawer.classList.contains('open');
  if (open) {
    stopAutoPlay();
    renderOverview();
  }
  overviewDrawer.classList.toggle('open', open);
  overviewDrawer.setAttribute('aria-hidden', String(!open));
  overviewToggleBtn.classList.toggle('active', open);
  overviewToggleBtn.setAttribute('aria-pressed', String(open));
  document.body.classList.toggle('overview-open', open);
}

overviewToggleBtn.addEventListener('click', () => toggleOverview());
document.getElementById('closeOverviewBtn').addEventListener('click', () => toggleOverview(false));

/* ==========================================================
   NAVIGATION, AUTO-RIDE, SCROLL, SWIPE & KEYBOARD
   ========================================================== */
function goToStop(idx) {
  const clamped = Math.max(0, Math.min(STOPS.length - 1, idx));
  if (clamped === currentStop) return;
  currentStop = clamped;
  renderStop(true);
}

function toggleAutoPlay() {
  if (isAutoPlaying) {
    stopAutoPlay();
  } else {
    isAutoPlaying = true;
    document.getElementById('autoPlayBtn').classList.add('playing');
    document.getElementById('autoPlayBtn').setAttribute('aria-pressed', 'true');
    document.getElementById('playIcon').textContent = '❚❚';
    applyUIText();
    autoPlayTimer = setInterval(() => {
      if (currentStop >= STOPS.length - 1) {
        goToStop(0);
      } else {
        goToStop(currentStop + 1);
      }
    }, 5200);
  }
}

function stopAutoPlay() {
  if (!isAutoPlaying) return;
  isAutoPlaying = false;
  clearInterval(autoPlayTimer);
  document.getElementById('autoPlayBtn').classList.remove('playing');
  document.getElementById('autoPlayBtn').setAttribute('aria-pressed', 'false');
  document.getElementById('playIcon').textContent = '▶';
  applyUIText();
}

document.getElementById('brandReset').addEventListener('click', () => {
  toggleOverview(false);
  goToStop(0);
});
document.getElementById('prevStopBtn').addEventListener('click', () => { stopAutoPlay(); goToStop(currentStop - 1); });
document.getElementById('nextStopBtn').addEventListener('click', () => { stopAutoPlay(); goToStop(currentStop + 1); });
document.getElementById('mobPrevBtn').addEventListener('click', () => { stopAutoPlay(); goToStop(currentStop - 1); });
document.getElementById('mobNextBtn').addEventListener('click', () => { stopAutoPlay(); goToStop(currentStop + 1); });
document.getElementById('autoPlayBtn').addEventListener('click', toggleAutoPlay);

document.querySelectorAll('[data-zone-jump]').forEach((btn) => {
  btn.addEventListener('click', () => {
    stopAutoPlay();
    toggleOverview(false);
    goToStop(Number(btn.dataset.zoneJump));
  });
});

document.getElementById('soundToggleBtn').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  document.getElementById('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
  document.getElementById('soundToggleBtn').setAttribute('aria-pressed', String(soundEnabled));
  if (soundEnabled) playStationChime();
});

document.getElementById('langToggle').addEventListener('click', () => {
  lang = lang === 'th' ? 'en' : 'th';
  applyUIText();
  renderStop(false);
  if (overviewDrawer.classList.contains('open')) renderOverview();
});

// Clickable Knight & Boss Dragon Interactions
let speechTimer;
function triggerKnightCharge() {
  const knight = document.getElementById('knightRider');
  knight.classList.remove('charging');
  void knight.offsetWidth;
  knight.classList.add('charging', 'talking');
  playKnightFanfare();
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => knight.classList.remove('talking'), 2500);
}

function triggerDragonBattle() {
  const knight = document.getElementById('knightRider');
  const dragon = document.getElementById('bossDragon');
  const isMobile = window.innerWidth <= 720;
  const restLeft = isMobile ? '37%' : '62%';

  // Measure actual Dragon position so the Knight lunges right into its face on ANY screen width (even 1920px / 4K)
  const dockRect = knight.parentElement.getBoundingClientRect();
  const dragonRect = dragon.getBoundingClientRect();
  const knightRect = knight.getBoundingClientRect();
  const strikePx = Math.max(0, dragonRect.left - dockRect.left - knightRect.width + 48);

  knight.classList.add('attacking');
  knight.style.left = `${strikePx}px`;
  triggerKnightCharge();

  setTimeout(() => {
    dragon.classList.remove('hit');
    void dragon.offsetWidth;
    dragon.classList.add('hit');

    dragonSlain = !dragonSlain;
    dragon.classList.toggle('slain', dragonSlain);
    applyUIText();
    if (STOPS[currentStop].type === 'contact') {
      renderLeftQuickActions(STOPS[currentStop]);
    }
  }, 240);

  setTimeout(() => {
    knight.style.left = restLeft;
  }, 580);

  setTimeout(() => {
    knight.classList.remove('attacking');
    dragon.classList.remove('hit');
  }, 1050);
}

document.getElementById('knightRider').addEventListener('click', () => {
  if (currentStop === STOPS.length - 1) triggerDragonBattle();
  else triggerKnightCharge();
});

document.getElementById('bossDragon').addEventListener('click', triggerDragonBattle);

// Mouse Wheel Scroll-to-Ride (edge-aware in stacked/split-screen mode so you can read & still scroll to next stop)
window.addEventListener(
  'wheel',
  (e) => {
    if (modal.classList.contains('open') || overviewDrawer.classList.contains('open')) return;
    if (Math.abs(e.deltaY) < 22 || wheelLocked) return;

    if (window.innerWidth <= 1080) {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 6;
      const atTop = window.scrollY <= 6;
      if (e.deltaY > 0 && !atBottom) return;
      if (e.deltaY < 0 && !atTop) return;
    } else {
      const ticketBody = e.target.closest('.ticket-body');
      if (ticketBody) {
        const canScrollDown = ticketBody.scrollTop + ticketBody.clientHeight < ticketBody.scrollHeight - 2;
        const canScrollUp = ticketBody.scrollTop > 2;
        if ((e.deltaY > 0 && canScrollDown) || (e.deltaY < 0 && canScrollUp)) return;
      }
    }

    wheelLocked = true;
    stopAutoPlay();
    if (e.deltaY > 0) goToStop(currentStop + 1);
    else goToStop(currentStop - 1);
    setTimeout(() => {
      wheelLocked = false;
    }, 580);
  },
  { passive: true }
);

// Touch Swipe Left/Right on Mobile
let touchStartX = 0;
let touchStartY = 0;
window.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
});
window.addEventListener('touchend', (e) => {
  if (modal.classList.contains('open') || overviewDrawer.classList.contains('open')) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    stopAutoPlay();
    if (dx < 0) goToStop(currentStop + 1);
    else goToStop(currentStop - 1);
  }
});

// Keyboard Arrows & Escape
document.addEventListener('keydown', (e) => {
  if (modal.classList.contains('open')) {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft' && activeImages.length > 1) galleryPrev.click();
    if (e.key === 'ArrowRight' && activeImages.length > 1) galleryNext.click();
    return;
  }
  if (overviewDrawer.classList.contains('open')) {
    if (e.key === 'Escape') toggleOverview(false);
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    stopAutoPlay();
    goToStop(currentStop + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    stopAutoPlay();
    goToStop(currentStop - 1);
  }
});

// Copy Helper + Toast
const toast = document.getElementById('toast');
let toastTimer;
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  toast.textContent = UI_TEXT[lang].copied + text;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* Init */
buildStars();
applyUIText();
renderStop(false);
