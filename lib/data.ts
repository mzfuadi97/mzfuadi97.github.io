import type { Text } from "@/lib/i18n";

export const site = {
  name: "Muhammad Zaki Fuadi",
  role: "Data Analyst / System Analyst",
  tagline:
    "4 years of experience turning data, reporting, and internal systems into faster, clearer business decisions.",
  email: "mzfuadi@gmail.com",
  github: "https://github.com/mzfuadi97",
  // Membuka jendela pesan LinkedIn ke akun ini
  linkedin: "https://www.linkedin.com/messaging/compose/?recipient=mzfuadi97",
  portfolio: "https://bit.ly/Portofolio-Zaki-v2",
  cv: "/Muhammad-Zaki-Fuadi-CV.pdf",
};

// Teks di antara **...** tampil dengan highlight kuning
export const aboutTopics = [
  {
    title: { id: "Asal mula", en: "Background" },
    body: { id: "Saya lulusan **S1 Matematika Universitas Negeri Yogyakarta**. Karier data saya dimulai dari magang klasifikasi data sumur di Geotama Energi, lalu berlanjut ke sensus dan pemetaan di BPS Banjarmasin, sampai menjadi **PIC Data Analyst di Trio Motor**.", en: "I hold a **Bachelor's degree in Mathematics** from Yogyakarta State University. My data career began with an internship classifying well data at Geotama Energi, continued with census and mapping work at BPS Banjarmasin, and led to a **PIC Data Analyst role at Trio Motor**." },
  },
  {
    title: { id: "Fokus saat ini", en: "Current focus" },
    body: { id: "Saat ini saya sedang belajar dan memperdalam **data engineering dan cloud**: merancang pipeline yang andal, mengolah data berskala besar, dan mengelola data warehouse. Alat yang saya dalami antara lain **Airflow, Spark, dbt, dan BigQuery**.", en: "I am currently learning and deepening my skills in **data engineering and cloud**: designing reliable pipelines, processing data at scale, and managing data warehouses. The tools I focus on include **Airflow, Spark, dbt, and BigQuery**." },
  },
  {
    title: { id: "Minat", en: "Interests" },
    body: { id: "Saya paling tertarik **membangun sistem dan otomasi** yang menghilangkan pekerjaan berulang, dari pengumpulan data terjadwal sampai laporan dan peringatan otomatis. Salah satunya, saya menyatukan **10 portal internal menjadi satu platform untuk 461 pengguna**.", en: "I am most interested in **building systems and automation** that remove repetitive work, from scheduled data collection to automated reports and alerts. For example, I merged **10 internal portals into one platform for 461 users**." },
  },
  {
    title: { id: "Cara kerja", en: "How I work" },
    body: { id: "Saya mulai dari **pertanyaan bisnisnya, bukan dari alatnya**. Setelah itu saya memeriksa sumber data, menyamakan definisi setiap metrik, mengotomatiskan pekerjaan yang berulang, dan **mengukur hasilnya**.", en: "I start with the **business question, not the tool**. Then I check the data sources, align the definition of every metric, automate repetitive work, and **measure the result**." },
  },
];

export const toolGroups = [
  { title: { id: "Analisis & BI", en: "Analysis & BI" }, tools: ["SQL", "Power BI", "Looker", "Streamlit", "Spreadsheet"] },
  { title: { id: "Data engineering", en: "Data engineering" }, tools: ["Airflow", "Spark", "Kafka", "dbt", "BigQuery"] },
  { title: { id: "Otomasi & AI", en: "Automation & AI" }, tools: ["Python", "Selenium", "Playwright", "n8n", "LLM API"] },
  { title: { id: "Web & sistem", en: "Web & systems" }, tools: ["PHP", "JavaScript", "React", "Go", "MySQL"] },
];

export const services = [
  {
    title: { id: "Analisis Data & BI", en: "Data Analysis & BI" },
    description:
      { id: "Menganalisis data operasional dan membangun dashboard yang memperjelas tren, KPI, dan keputusan.", en: "Analyze operational data and build dashboards that surface trends, KPIs, and decisions clearly." },
  },
  {
    title: { id: "Data Engineering & Otomasi", en: "Data Engineering & Automation" },
    description:
      { id: "Membangun scraping, ETL, dan pipeline terjadwal yang mengubah sumber mentah menjadi data andal siap pakai.", en: "Build scraping, ETL, and scheduled pipelines that turn raw sources into reliable, ready-to-use data." },
  },
  {
    title: { id: "Pengembangan Web & Sistem", en: "Web & System Development" },
    description:
      { id: "Membangun sistem web internal yang merapikan alur kerja, memangkas kerja manual, dan mempercepat waktu respons.", en: "Ship internal web systems that streamline workflows, cut manual work, and improve response time." },
  },
];

export const cleanCodeTips = [
  { title: "Start with the question", body: "Define the decision the data must support before building." },
  { title: "Validate sources", body: "Check freshness, coverage, and ownership before trusting numbers." },
  { title: "Automate repeat work", body: "Turn manual reports and scraping into scheduled pipelines." },
  { title: "Make metrics consistent", body: "One definition per KPI across dashboards and teams." },
  { title: "Document assumptions", body: "Record filters, joins, and caveats so results stay reproducible." },
  { title: "Design for clarity", body: "Show trends, comparisons, and outliers before decoration." },
  { title: "Ship measurable impact", body: "Track time saved, speed gained, and outcomes improved." },
];

export type CareerStep = {
  period: string;
  title: Text;
  company: string;
  result: Text;
  tools: string[];
  icon: "code" | "database" | "map" | "rocket";
};

// Urut dari yang paling awal (kiri) ke terbaru (kanan). Cukup satu hasil utama per peran supaya cepat dibaca.
export const careerSteps: CareerStep[] = [
  {
    period: "Feb 2020 - Jun 2021",
    title: { id: "Admin Sensus & GIS Analyst", en: "Census Admin & GIS Analyst" },
    company: "BPS Banjarmasin",
    result: { id: "Memetakan 70.000 rumah di 12 area, 40% lebih cepat dari tenggat.", en: "Mapped 70,000 houses across 12 areas, 40% faster than the deadline." },
    tools: ["GIS", "Mapping"],
    icon: "map",
  },
  {
    period: "Oct 2021 - Sep 2022",
    title: { id: "PIC Data Analyst & Supervisor CS", en: "PIC Data Analyst & CS Supervisor" },
    company: "PT. Trio Motor",
    result: { id: "Membangun data warehouse dan membantu menaikkan KPI customer care dari 85,70% ke 87,40%.", en: "Built the data warehouse and helped raise the customer care KPI from 85.70% to 87.40%." },
    tools: ["SQL Server", "Power BI", "Spreadsheet"],
    icon: "database",
  },
  {
    period: "Sep 2024 - Oct 2025",
    title: { id: "Data Scraper (Freelance)", en: "Data Scraper (Freelance)" },
    company: "PT Spesial Iswara Medika",
    result: { id: "Mengolah publikasi medis dan media sosial menjadi klaster topik untuk analisis pemasaran.", en: "Turned medical publications and social media into topic clusters for marketing analysis." },
    tools: ["Python", "Selenium", "NLP"],
    icon: "code",
  },
  {
    period: "Apr 2025 - Jul 2026",
    title: { id: "Fullstack Web Developer & IT Support", en: "Fullstack Web Developer & IT Support" },
    company: "PT. Mitra Megah Profitamas",
    result: { id: "Menggabungkan 10 portal menjadi satu untuk 461 pengguna dan mempercepat halaman lambat dari 5-8 detik menjadi sekitar 0,5 detik.", en: "Merged 10 portals into one for 461 users and cut slow pages from 5-8s to about 0.5s." },
    tools: ["PHP", "MySQL", "JavaScript"],
    icon: "rocket",
  },
];

export const otherExperience = [
  { title: { id: "Data Logistik", en: "Data Logistics" }, company: "LokaDataID", period: "Jun 2024 - Nov 2024" },
  { title: { id: "Magang Data Analyst", en: "Data Analyst Intern" }, company: "ICE Indonesia, BSD", period: "Mar 2024 - Jun 2024" },
  { title: { id: "Data Scientist (berbasis proyek)", en: "Data Scientist (Project-based)" }, company: "Dibimbing x Bukit Vista", period: "May 2023 - Jul 2023" },
  { title: { id: "Magang Data Analyst", en: "Data Analyst Intern" }, company: "PT. Geotama Energi", period: "Oct 2017 - Jan 2018" },
];

export const education = [
  { school: { id: "Universitas Negeri Yogyakarta", en: "Yogyakarta State University" }, degree: { id: "S1 Matematika", en: "B.Sc. in Mathematics" }, period: "Sep 2015 - Aug 2019", note: { id: "Skripsi: Value of Estimation The Operational Risks With Bayesian Method. Hibah PKM-KC 2015 (HOSWARD).", en: "Thesis: Value of Estimation The Operational Risks With Bayesian Method. PKM-KC 2015 grant (HOSWARD)." } },
  { school: { id: "IYKRA, Jakarta", en: "IYKRA, Jakarta" }, degree: { id: "DataFellowship (Data Engineering)", en: "DataFellowship (Data Engineering)" }, period: "Nov 2022 - Feb 2023", note: { id: "Proyek pemasaran perbankan: RFM, Lambda Architecture, dashboard.", en: "Banking marketing project: RFM, Lambda Architecture, dashboard." } },
  { school: { id: "DQLab", en: "DQLab" }, degree: { id: "Pelatihan Data Analyst (Pentaho, LinxR, Streamlit)", en: "Data Analyst Training (Pentaho, LinxR, Streamlit)" }, period: "Jan 2024 - Mar 2024", note: { id: "Proyek: prediksi harga properti dan analisis data kesehatan masyarakat.", en: "Projects: property price prediction and public health data analysis." } },
  { school: { id: "Inco Academy / LSP Informatika", en: "Inco Academy / LSP Informatika" }, degree: { id: "Green Digital Skill & Sertifikasi Data Science", en: "Green Digital Skill & Data Science Certification" }, period: "2023 - 2024", note: { id: "Capstone akuntansi karbon/AI dan sertifikasi data science RapidMiner.", en: "Carbon accounting/AI capstone and RapidMiner data science certification." } },
];

export type Project = {
  slug: string;
  year: number;
  title: Text;
  summary: Text;
  bullets: Text[];
  tech: string[];
  /** Isi hanya jika proyek punya link sendiri; tombolnya muncul otomatis. */
  demo?: string;
  code?: string;
  image: string;
};

export const projects: Project[] = [
  {
    slug: "google-maps-review-monitoring",
    year: 2026,
    title: { id: "Dashboard Kualitas Layanan Antar Lokasi", en: "Multi-Location Service Quality Dashboard" },
    summary: { id: "Memantau ulasan Google Maps di banyak lokasi dengan analisis sentimen LLM dan peringatan otomatis.", en: "Monitored Google Maps reviews across locations with LLM sentiment analysis and automated alerts." },
    bullets: [
      { id: "Pengumpulan ulasan bertahap tanpa duplikasi (Flask + Playwright + MariaDB)", en: "Incremental review collection without duplication (Flask + Playwright + MariaDB)" },
      { id: "Analisis sentimen dan topik dengan LLM, dengan kamus Bahasa Indonesia sebagai cadangan", en: "Sentiment and topic analysis via LLM with Indonesian dictionary fallback" },
      { id: "Peringatan ulasan negatif dan halaman validasi sentimen", en: "Negative-review alerts and sentiment validation page" },
    ],
    tech: ["Python", "Flask", "Playwright", "MariaDB", "LLM API"],
    demo: "https://darling-empanada-231c94.netlify.app/",
    image: "/projects/google-maps-review-monitoring.webp",
  },
  {
    slug: "indonesia-coal-export-dashboard",
    year: 2026,
    title: { id: "Dashboard Analisis Ekspor Batubara Indonesia", en: "Indonesia Coal Export Analysis Dashboard" },
    summary: { id: "Menganalisis ekspor batubara Indonesia 2016-2026 dengan data API UN Comtrade di Power BI.", en: "Analyzed Indonesia coal exports 2016-2026 using UN Comtrade API data in Power BI." },
    bullets: [
      { id: "Memantau nilai, volume, dan harga ekspor dengan data yang dibersihkan lewat DAX", en: "Tracked value, volume, and export price with DAX-cleaned data" },
      { id: "Membandingkan pasar tujuan dan harga acuan Australia", en: "Compared destination markets and Australian benchmark prices" },
      { id: "Menemukan nilai ekspor 2025 US$24,48 miliar, turun 19,7% YoY karena harga per ton menurun", en: "Found 2025 export value US$24.48B, down 19.7% YoY on lower price/ton" },
    ],
    tech: ["Power BI", "DAX", "UN Comtrade API"],
    code: "https://github.com/mzfuadi97/halotech_coal_pbi",
    image: "/projects/indonesia-coal-export-dashboard.webp",
  },
  {
    slug: "cpns-2026-formation-mapping",
    year: 2026,
    title: { id: "Sistem Pemetaan Formasi CPNS 2026", en: "CPNS 2026 Formation Mapping System" },
    summary: { id: "Memetakan formasi CPNS 2026 dan memperkirakan tingkat persaingan menurut jurusan dan domisili.", en: "Mapped CPNS 2026 formations and estimated competition by major and domicile." },
    bullets: [
      { id: "Scraping formasi SSCASN, berita, dan media sosial ke dalam satu pipeline", en: "Scraped SSCASN formations, news, and social media into one pipeline" },
      { id: "Ekstraksi data pelamar BKN dengan OCR untuk analisis pesaing", en: "Extracted BKN applicant data with OCR for competitor analysis" },
      { id: "Competition Index dari irisan kualifikasi, kuota alternatif, dan kelangkaan formasi", en: "Competition Index from qualification overlap, alternative quota, and scarcity" },
    ],
    tech: ["Python", "Flask", "Tailwind", "Apify", "OCR"],
    demo: "https://infocpns.onrender.com/",
    image: "/projects/cpns-2026-formation-mapping.webp",
  },
  {
    slug: "kalsel-pdrb-forecasting",
    year: 2026,
    title: { id: "Otomatisasi Data Ekonomi Kalimantan", en: "Kalimantan Economic Data Automation" },
    summary: { id: "Meramalkan PDRB ADHK Kalimantan Selatan dan memantau performa model.", en: "Forecasted South Kalimantan PDRB ADHK and monitored model performance." },
    bullets: [
      { id: "Pipeline Airflow terjadwal untuk scraping harga pangan, inflasi, dan berita", en: "Scheduled Airflow pipeline scraping food prices, inflation, and news" },
      { id: "Dashboard Streamlit untuk prediksi dan pemantauan", en: "Streamlit dashboard for prediction and monitoring" },
      { id: "Integrasi Prometheus-Grafana untuk memantau performa model", en: "Prometheus-Grafana integration for model performance monitoring" },
    ],
    tech: ["Python", "Airflow", "Docker", "Grafana", "Streamlit"],
    demo: "https://ekonomi-kalimantan-publik.pages.dev/",
    image: "/projects/kalsel-pdrb-forecasting.webp",
  },
  {
    slug: "php-to-golang-migration",
    year: 2026,
    title: { id: "Migrasi PHP ke Golang", en: "PHP to Golang Migration" },
    summary: { id: "Memigrasikan sistem PHP native ke REST API Golang + React untuk mengatasi dashboard yang lambat.", en: "Migrated a native PHP system to a Golang REST API + React to fix slow dashboards." },
    bullets: [
      { id: "Menjalankan query paralel dengan goroutine dan mengoptimalkan database", en: "Parallelized queries with goroutines and optimized the database" },
      { id: "Memangkas waktu muat dashboard dari 11 menjadi 0,4 detik", en: "Cut dashboard load time from 11s to 0.4s" },
      { id: "Kode lebih modular dan deployment lebih mudah lewat satu binary statis", en: "Delivered modular code and simpler deployment via single static binary" },
    ],
    tech: ["Go", "React", "MySQL", "REST API"],
    image: "/projects/php-to-golang-migration.webp",
  },
  {
    slug: "hse-insight-dashboard",
    year: 2026,
    title: { id: "HSE Insight: Analitik & AI Keselamatan Tambang", en: "HSE Insight: Mining Safety Analytics & AI" },
    summary: { id: "Mengotomatiskan analisis KPI HSE tambang dan rekomendasi AI dari impor Excel.", en: "Automated mining HSE KPI analysis and AI recommendations from Excel imports." },
    bullets: [
      { id: "Menghitung KPI LTIFR/ISR dan visualisasi tren secara otomatis", en: "Computed LTIFR/ISR KPIs and trend visualizations automatically" },
      { id: "Integrasi Gemini Flash untuk menyusun temuan dan rekomendasi PDCA", en: "Integrated Gemini Flash to generate PDCA findings and recommendations" },
      { id: "Menghilangkan analisis data mentah manual bagi tim HSE", en: "Removed manual raw-data analysis for HSE teams" },
    ],
    tech: ["Python", "HTML", "Gemini AI", "Netlify", "Vercel"],
    image: "/projects/hse-insight-dashboard.webp",
  },
  {
    slug: "mbg-buzzer-network-analysis",
    year: 2026,
    title: { id: "Analisis Jaringan Buzzer: #lanjutkanMBG", en: "Buzzer Network Analysis: #lanjutkanMBG" },
    summary: { id: "Menyelidiki promosi terkoordinasi pada #lanjutkanMBG dengan analisis graf dan network science.", en: "Investigated coordinated promotion on #lanjutkanMBG using graph and network science." },
    bullets: [
      { id: "Menyusun sinyal jaringan follow, waktu posting, kemiripan teks, dan usia akun", en: "Built follow-network, posting-time, text-similarity, and account-age signals" },
      { id: "Memvalidasi temuan di Neo4j lewat eksplorasi visual jaringan", en: "Validated findings in Neo4j for visual network exploration" },
      { id: "Menggabungkan lima sinyal independen menjadi bukti kuantitatif", en: "Combined five independent signals into quantitative evidence" },
    ],
    tech: ["Python", "Neo4j", "NetworkX", "Apify"],
    image: "/projects/mbg-buzzer-network-analysis.webp",
  },
  {
    slug: "career-ai-platform",
    year: 2026,
    title: { id: "Career AI: Isi Otomatis & Analisis ATS", en: "Career AI: Auto-Fill & ATS Analysis" },
    summary: { id: "Membangun platform AI untuk isi biodata sekali, pengisian form otomatis, dan analisis ATS.", en: "Built an AI platform for one-time biodata fill, auto form filling, and ATS analysis." },
    bullets: [
      { id: "Ringkasan profil kandidat agar evaluasi HR lebih cepat", en: "Generated candidate profiling summaries for faster HR evaluation" },
      { id: "Membandingkan kecocokan resume dan lowongan dengan skor ATS", en: "Compared resume-to-job fit with ATS scoring" },
      { id: "Mengurangi pengisian form lamaran yang berulang", en: "Reduced repetitive job-application form filling" },
    ],
    tech: ["Next.js", "Google AI Studio", "Firebase"],
    image: "/projects/career-ai-platform.webp",
  },
  {
    slug: "trackunit-stock-monitoring",
    year: 2026,
    title: { id: "TrackUnit: Monitoring Stok Real-Time", en: "TrackUnit: Real-Time Stock Monitoring" },
    summary: { id: "Menggantikan pencatatan stok lewat WhatsApp/Excel dengan aplikasi web monitoring real-time yang terintegrasi.", en: "Replaced WhatsApp/Excel stock tracking with a real-time integrated monitoring web app." },
    bullets: [
      { id: "Pemantauan pergerakan unit real-time dan ramah ponsel hingga transaksi", en: "Real-time, mobile-friendly unit movement monitoring through transactions" },
      { id: "Alur data unit, user, dan master model semi-otomatis", en: "Semi-automated unit, user, and master-model data flow" },
      { id: "Membantu distribusi, sales, audit, dan C-level memantau stok", en: "Supported distribution, sales, audit, and C-level visibility" },
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    image: "/projects/trackunit-stock-monitoring.webp",
  },
  {
    slug: "eoffice-portal",
    year: 2025,
    title: { id: "EOFFICE: Portal Pegawai Terintegrasi", en: "EOFFICE: Integrated Employee Portal" },
    summary: { id: "Menyatukan berbagai portal internal menjadi satu akses web untuk pegawai.", en: "Unified multiple internal portals into one web access point for employees." },
    bullets: [
      { id: "Satu pintu masuk ke layanan dan tautan internal", en: "Single sign-on style entry to internal services and links" },
      { id: "Menyederhanakan alur kerja harian di berbagai perangkat", en: "Simplified daily workflows across devices" },
      { id: "Akses lebih cepat dan lebih mudah digunakan pegawai", en: "Improved access speed and usability for staff" },
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    image: "/projects/eoffice-portal.webp",
  },
  {
    slug: "it-asset-monitoring",
    year: 2026,
    title: { id: "Monitoring Aset IT", en: "IT Asset Monitoring" },
    summary: { id: "Pemantauan aset IT terpusat dan real-time di server on-premise.", en: "Centralized real-time IT asset monitoring on an on-premise server." },
    bullets: [
      { id: "Melacak perangkat IT perusahaan dalam satu sistem internal yang aman", en: "Tracked company IT devices in one secure internal system" },
      { id: "Mengotomatiskan pelacakan aset untuk mengurangi kerja manual", en: "Automated asset tracking to reduce manual work" },
      { id: "Data perusahaan sepenuhnya dikelola on-premise", en: "Kept company data fully on-premise" },
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS"],
    image: "/projects/it-asset-monitoring.webp",
  },
  {
    slug: "bank-marketing-data-pipeline",
    year: 2023,
    title: { id: "Pipeline Data Kampanye Pemasaran Bank", en: "Bank Marketing Campaign Data Pipeline" },
    summary: { id: "Membangun pipeline data end-to-end untuk menganalisis hasil kampanye deposito bank.", en: "Built an end-to-end data pipeline to analyze bank term-deposit campaign outcomes." },
    bullets: [
      { id: "Mengolah data kampanye dengan PySpark dan orkestrasi Airflow/Kafka", en: "Processed campaign data with PySpark and orchestrated with Airflow/Kafka" },
      { id: "Memodelkan data warehouse untuk analisis di Looker Studio", en: "Modeled warehouse outputs for analysis in Looker Studio" },
      { id: "Mengidentifikasi faktor yang terkait dengan keberhasilan penawaran deposito", en: "Identified features linked to successful deposit offers" },
    ],
    tech: ["Python", "PySpark", "Airflow", "Kafka", "GCP", "dbt"],
    image: "/projects/bank-marketing-data-pipeline.webp",
  },
];

// darkOutline: logo berwarna gelap yang butuh garis tepi terang di tema gelap
export const partners: { name: string; logo: string; darkOutline?: boolean }[] = [
  { name: "Badan Pusat Statistik", logo: "/images/partners/bps.png" },
  { name: "Trio Motor", logo: "/images/partners/trio-motor.png" },
  { name: "Mitra Suzuki", logo: "/images/partners/mitra-suzuki.png", darkOutline: true },
  { name: "ICE Indonesia", logo: "/images/partners/ice-bsd.png" },
  { name: "Lokadata", logo: "/images/partners/lokadata.png" },
  { name: "Bukit Vista", logo: "/images/partners/bukit-vista.png" },
  { name: "Geotama Energi", logo: "/images/partners/geotama-energi.png", darkOutline: true },
  { name: "Salsa Design", logo: "/images/partners/salsa-design.png", darkOutline: true },
  { name: "Upwork", logo: "/images/partners/upwork.png", darkOutline: true },
  { name: "PT Spesial Iswara Medika", logo: "/images/partners/iswara-medika.png", darkOutline: true },
];

export const techStack = {
  frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  backend: ["Python", "PHP", "SQL", "MySQL", "SQL Server", "PostgreSQL", "BigQuery"],
  tools: ["Power BI", "Looker", "Airflow", "dbt", "Kafka", "Spark", "Docker", "Git", "Selenium", "n8n"],
};
