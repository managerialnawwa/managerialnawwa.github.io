import { publicAsset } from "@/data/assets";

export type VentureId = "nexthour" | "yri" | "mutawwifmu" | "youtz";

export interface VentureStory {
  id: VentureId;
  index: string;
  organization: string;
  role: string;
  category: "Venture & Media" | "Governance & Sosial" | "Operasional & Brand";
  period: string;
  headline: string;
  summary: string;
  inCharge: string[];
  storyChallenge: string;
  storyExecution: string;
  impact: string;
  website?: string;
  websiteLabel?: string;
  profileUrl?: string;
  profileLabel?: string;
  accent: "lime" | "magenta" | "forest";
}

export interface ShowcaseSite {
  title: string;
  role: string;
  address: string;
  url: string;
  description: string;
  note: string;
  previewImage?: string;
  links: { href: string; label: string }[];
}

export interface OtherRole {
  organization: string;
  role: string;
  status: string;
  website?: string;
  instagram?: string;
  tiktok?: string;
  logo?: string;
}

export interface CoreExpertiseItem {
  index: string;
  title: string;
  description: string;
}

export const profile = {
  name: "Nawwariyah Dhiya",
  shortName: "Nawwa",
  brandHandle: "managerialnawwa",
  headline: "Managerial Professional · Entrepreneur · Business Development · Creative Strategist · Digital Creator",
  tagline: "Building brands, leading people & creating impact",
  email: "managerialnawwa@gmail.com",
  phone: "+62 8528 7567 864",
  phoneHref: "https://wa.me/6285287567864",
  instagram: "https://www.instagram.com/nawwariyahd/",
  instagramHandle: "@nawwariyahd",
  tiktok: "https://www.tiktok.com/@nawnahwa",
  tiktokHandle: "@nawnahwa",
  threads: "https://www.threads.net/@nawwariyahd",
  threadsHandle: "@nawwariyahd",
  siteUrl: "https://managerialnawwa.github.io/",
  credentialTitle: "Wisudawati Terbaik FISH UNJ 2025",
  credentialDetail: "Bachelor of Public Relations & Digital Communication",
};

export const heroHighlights = [
  {
    value: "4 Entitas",
    label: "Peran eksekutif aktif di bisnis, media, dan organisasi",
  },
  {
    value: "100K+ Followers",
    label: "Pertumbuhan komunitas Youth Ranger Indonesia dalam setahun",
  },
  {
    value: "Rp128,6 Jt+",
    label: "Tata kelola aksi donasi kemanusiaan YRI bersama Dompet Dhuafa",
  },
  {
    value: "6+ Prestasi",
    label: "Penghargaan nasional, delegasi internasional, dan riset jurnal",
  },
] as const;

export const manifestoText =
  "Bagi saya, kepemimpinan bukan sekadar jabatan di struktur organisasi, melainkan bagaimana menerjemahkan visi menjadi sistem kerja yang rapi, tim yang disiplin waktu, dan brand yang dipercaya publik.";

export const leadershipPillars = [
  "Executive Governance",
  "Brand Architecture",
  "Operational Scaling",
  "Stakeholder Alignment",
  "Youth Ecosystem",
  "Media Direction",
  "Strategic Partnership",
  "Public Relations",
] as const;

export const ventures: VentureStory[] = [
  {
    id: "nexthour",
    index: "01",
    organization: "nexthour",
    role: "Founder & CEO",
    category: "Venture & Media",
    period: "Segera hadir",
    headline: "Membangun arah produk, model bisnis, dan eksekusi tim dari titik nol.",
    summary:
      "Menginisiasi dan memimpin nexthour.co sebagai pendiri, memastikan setiap keputusan produk, komunikasi merek, dan kemitraan berjalan dalam satu arah strategis.",
    inCharge: [
      "Merumuskan visi bisnis, positioning layanan, serta peta jalan pengembangan.",
      "Mengorkestrasi kerja lintas fungsi agar target eksekusi tercapai tepat waktu.",
      "Memimpin negosiasi strategis dan representasi utama di hadapan mitra.",
    ],
    storyChallenge:
      "Membangun entitas baru membutuhkan kejelasan posisi di pasar sekaligus disiplin eksekusi agar ide tidak berhenti sebagai konsep.",
    storyExecution:
      "Sebagai Founder & CEO, saya menyusun kerangka kerja operasional sejak awal, menetapkan standar kualitas output tim, dan turun langsung mengawal komunikasi dengan mitra strategis pertama.",
    impact: "Fondasi operasional dan arah brand terbentuk rapi sejak fase inisiasi.",
    accent: "lime",
    profileUrl: "https://www.instagram.com/nexthour.co/",
    profileLabel: "Instagram nexthour ↗",
  },
  {
    id: "yri",
    index: "02",
    organization: "Youth Ranger Indonesia",
    role: "CEO Governance · Chief Executive Officer of Governance",
    category: "Governance & Sosial",
    period: "Aktif · Nasional",
    headline: "Mengawal tata kelola organisasi kepemudaan nasional dan kolaborasi lintas kementerian.",
    summary:
      "Memegang kendali governance dan representasi eksekutif di Youth Ranger Indonesia, termasuk program Duta Potensi Pemuda Indonesia, International Youth Potential Summit (IYPS), serta aksi sosial nasional.",
    inCharge: [
      "Mengawal kolaborasi strategis bersama Kemenpora RI pada penobatan Duta Potensi Pemuda Indonesia (DPPI) 2025.",
      "Memimpin representasi resmi pada penyaluran donasi kemanusiaan Rp128.691.799 bersama Dompet Dhuafa untuk penyintas bencana di Sumatra.",
      "Memberikan sambutan eksekutif pada Government Visit ke Kementerian Pariwisata RI serta memaparkan dampak pengabdian masyarakat YRI di Bangka Belitung.",
    ],
    storyChallenge:
      "Organisasi kepemudaan berskala nasional dengan program lintas provinsi dan konferensi internasional (IYPS) menuntut tata kelola serta akuntabilitas yang ketat.",
    storyExecution:
      "Di posisi CEO Governance, saya menata struktur pertanggungjawaban pengurus (Impactman), mendampingi eksekusi program pengabdian hingga konferensi internasional, serta mewakili institusi di hadapan pimpinan kementerian dan lembaga filantropi.",
    impact: "Tata kelola program nasional berjalan terukur, termasuk penyaluran donasi Rp128,6 juta+ dan kemitraan resmi kementerian.",
    website: "https://youthrangerindonesia.com",
    websiteLabel: "Buka Website YRI ↗",
    profileUrl: "https://www.iyps-yri.org/about",
    profileLabel: "Platform IYPS ↗",
    accent: "magenta",
  },
  {
    id: "mutawwifmu",
    index: "03",
    organization: "PT Mutawwifmu Karya Bangsa",
    role: "COO & Brand Manager",
    category: "Operasional & Brand",
    period: "Aktif",
    headline: "Menyatukan ketepatan operasional lapangan dengan kekuatan identitas brand.",
    summary:
      "Memimpin operasional harian sekaligus arsitektur brand untuk layanan land arrangement perjalanan umrah dan wisata halal global (visa, hotel, transportasi, dan mutawwif profesional).",
    inCharge: [
      "Mengendalikan alur kerja operasional layanan mitra biro perjalanan dari persiapan hingga pendampingan ibadah di Tanah Suci.",
      "Membangun wajah brand Mutawwifmu, mulai dari arah narasi website, social media handling, hingga materi penawaran kemitraan.",
      "Menjaga standar kualitas layanan lapangan agar selaras dengan reputasi perusahaan di mata mitra dan jamaah.",
    ],
    storyChallenge:
      "Industri perjalanan ibadah menuntut ketelitian tinggi di lapangan sekaligus citra perusahaan yang kredibel di mata mitra travel.",
    storyExecution:
      "Memegang peran ganda sebagai COO dan Brand Manager memungkinkan saya menyelaraskan janji komunikasi brand dengan realitas SOP operasional yang dijalankan tim setiap hari.",
    impact: "Sistem layanan land arrangement berjalan terstandar dengan citra merek yang dipercaya mitra.",
    website: "https://mutawwifmu.com",
    websiteLabel: "Buka Website Mutawwifmu ↗",
    accent: "forest",
    profileUrl: "https://www.instagram.com/mutawwifmu/",
    profileLabel: "Instagram Mutawwifmu ↗",
  },
  {
    id: "youtz",
    index: "04",
    organization: "Youtz Media Corp",
    role: "Managing Director",
    category: "Venture & Media",
    period: "Aktif",
    headline: "Menggerakkan dapur media kreatif dan ekosistem komunitas Gen Z & Milenial.",
    summary:
      "Memimpin jalannya operasional media digital (youtzmedia.id) di bawah naungan PT Kreasi Potensi Indonesia, mencakup manajemen redaksi, strategi konten kreatif, dan kolaborasi ekosistem.",
    inCharge: [
      "Mengawasi operasional harian redaksi serta menjaga kualitas penulisan dan penyuntingan liputan strategis (termasuk agenda ekonomi kreatif nasional WCCE).",
      "Menyelaraskan pertumbuhan komunitas pembaca muda dengan kebutuhan social media handling dan kampanye mitra brand.",
      "Membina budaya kerja tim yang disiplin waktu, adaptif, dan relevan dengan dinamika audiens Gen Z serta Milenial.",
    ],
    storyChallenge:
      "Media anak muda bergerak sangat cepat; tantangan utamanya adalah menjaga konsistensi akurasi redaksi dan ketepatan jadwal di tengah tingginya arus konten.",
    storyExecution:
      "Sebagai Managing Director yang juga terjun di meja redaksi, saya membangun alur koordinasi antar-divisi kreatif, memantau kalender publikasi di youtzmedia.id, dan memastikan kejelasan prioritas tim.",
    impact: "Operasional portal youtzmedia.id dan tim kreatif berjalan stabil dengan kolaborasi ekosistem yang terus bertumbuh.",
    website: "https://youtzmedia.id",
    websiteLabel: "Buka Website Youtz Media ↗",
    profileUrl: "https://www.instagram.com/youtzcorp/",
    profileLabel: "Instagram Youtz Corp ↗",
    accent: "lime",
  },
];

export const otherRoles: OtherRole[] = [
  { organization: "International Youth Potential Summit (IYPS)", role: "Advisor", status: "Aktif", website: "https://www.iyps-yri.org/", instagram: "https://www.instagram.com/iyps.yri/", logo: "/assets/iyps-og-card.svg" },
  { organization: "Youtz Community Hub", role: "Managing Director", status: "Aktif", logo: "/assets/logo-youtz.png" },
  { organization: "Public Figure Hub", role: "Managing Director", status: "Aktif", logo: "/assets/logo-youtz.png" },
  { organization: "Youtz Management", role: "Ekosistem Youtz", status: "Aktif", logo: "/assets/logo-youtz.png" },
  { organization: "Pryvo.id", role: "Segera hadir", status: "Coming soon", website: "https://pryvo.id/id" },
  { organization: "jamtayang.co", role: "Speaker", status: "Segera hadir", website: "https://jamtayang.co" },
];

export const collaborationProjects = [
  "With Allah (Logo & Brand Guideline)", "International Kingdom", "OSA (Active)", "Musikal Nada-Nada Cinta (Active)",
  "Youtz Media", "Jago Syariah", "Tempo Scan", "Rukun Fest", "Pryvo", "NUO (Nassarudin Umar Office)",
  "Indonesia Emas Mengabdi", "Gentem Group", "KemenPPA", "Youtz Management", "Public Figure Hub",
  "Youtz Community Hub", "PPIDK ASIANIA", "Kemenpora", "Mutawwifmu", "Dompet Dhuafa", "Google", "Ekraf",
  "PKM", "Ambiverse", "Womanhub", "Paragon", "ILO", "Menara Syariah", "Ziora Beauty", "Oxygena Wellness",
  "AYO ASEAN", "Kementerian Pariwisata", "Pijar Foundation", "Kita Bisa", "Joe Collin", "Dibimbing.id",
  "Cakrawala University", "Kementerian Pertanian", "Trashranger.id", "dutapotensi.id",
];

export const creativePortfolioLinks = [
  { label: "Lihat portofolio kreatif Nawwa", href: "https://drive.google.com/file/d/11N6mbdCp42z9IHbivsVdZByRWn40fehO/view?usp=sharing" },
  { label: "Rayakan perjalanan Nawwa", href: "https://www.instagram.com/reels/DB6RyyUShaH/" },
];

export const experienceHighlights = [
  { organization: "Youth Ranger Indonesia", role: "Chief Executive Officer · Governance", period: "Jan 2025 – sekarang", detail: "Mengarahkan tata kelola lintas divisi, menyusun SOP dan alur kerja, serta mengembangkan strategi komunikasi organisasi." },
  { organization: "PT Mutawwifmu Karya Bangsa", role: "Chief Operating Officer & Brand Manager", period: "Jul 2024 – sekarang", detail: "Membangun identitas brand, panduan komunikasi, strategi konten, dan sistem operasional." },
  { organization: "Youth Ranger Indonesia", role: "Chief Creative & Marketing", period: "Jan 2023 – Mei 2024", detail: "Memimpin konten dan pemasaran; CV mencatat pertumbuhan 100.000+ pengikut dalam setahun." },
  { organization: "PT Dibimbing Digital Indonesia", role: "Social Media Officer · Internship MSIB Batch 7", period: "Agu – Des 2024", detail: "Mengembangkan konten lintas platform, brief kreatif, publikasi harian, dan laporan kampanye." },
  { organization: "TV Tani · Kementerian Pertanian", role: "Creative Production · Penulis, Voice Over, Editor", period: "Jan – Mei 2024", detail: "Menyunting 20+ video berita pertanian dan membuat naskah serta voice-over." },
  { organization: "International Youth Potential Summit · Malaysia", role: "Graphic Design & Creative Leader", period: "Jun 2023 – Jul 2024", detail: "Menghasilkan 30+ desain dalam satu bulan serta menyusun alur kerja tim kreatif." },
  { organization: "Joe Collin Jewellery", role: "Social Media & Content Planner", period: "Agu – Des 2023", detail: "Membangun kalender editorial, sistem brief, pilar konten, dan panduan tone of voice." },
];

export const skills = [
  "Leadership", "Digital Marketing", "Social Media Strategy", "Content Planning", "Copywriting", "Content Writing",
  "Creative Direction", "Graphic Design", "Typography", "Video Editing", "Voice Over", "Public Speaking",
  "Team Collaboration", "Time Management", "Problem Solving",
];

export const toolsAndLanguages = [
  "Microsoft Office", "Google Workspace", "Google Analytics", "Trello", "CapCut", "Adobe Premiere Pro",
  "Bahasa Indonesia · Native", "English · Professional working proficiency",
];

export const coreExpertise: CoreExpertiseItem[] = [
  { index: "01", title: "Executive leadership", description: "Organizational governance, team management, SOPs, workflow design, workload and performance systems." },
  { index: "02", title: "Business development", description: "Brand positioning, stakeholder coordination, commercial strategy and entrepreneurial development." },
  { index: "03", title: "Creative strategy", description: "Brand identity, creative direction, campaign planning, visual systems and brand guidelines." },
  { index: "04", title: "Digital marketing", description: "Social media strategy, content pillars, audience development, analytics and reporting." },
  { index: "05", title: "Content & production", description: "Copywriting, graphic design, directing, editing, voice-over, podcasting and digital storytelling." },
  { index: "06", title: "Communication", description: "Public relations, presentations, mentorship, stakeholder engagement and cross-team collaboration." },
];

export const showcaseSites: ShowcaseSite[] = [
  {
    title: "Youth Ranger Indonesia",
    role: "CEO Governance",
    address: "youthrangerindonesia.com",
    url: "https://youthrangerindonesia.com",
    description:
      "Portal resmi organisasi kepemudaan nasional tempat saya mengawal tata kelola program, kolaborasi kementerian (Kemenpora & Kemenpar), serta gerakan sosial bersama Dompet Dhuafa.",
    note: "Tangkapan layar beranda resmi youthrangerindonesia.com.",
    previewImage: publicAsset("/assets/youthrangerindonesia-preview.jpg"),
    links: [
      { href: "https://youthrangerindonesia.com", label: "Kunjungi youthrangerindonesia.com ↗" },
      { href: "https://www.iyps-yri.org/about", label: "Lihat Platform IYPS ↗" },
    ],
  },
  {
    title: "PT Mutawwifmu Karya Bangsa",
    role: "COO & Brand Manager",
    address: "mutawwifmu.com",
    url: "https://mutawwifmu.com",
    description:
      "Website layanan land arrangement umrah yang merepresentasikan standar operasional dan identitas brand Mutawwifmu, lengkap dengan kalkulator paket dan daftar layanan.",
    note: "Preview interaktif langsung ukuran desktop (1520px) dari mutawwifmu.com.",
    links: [{ href: "https://mutawwifmu.com", label: "Kunjungi mutawwifmu.com ↗" }],
  },
  {
    title: "Youtz Media Corp",
    role: "Managing Director",
    address: "youtzmedia.id",
    url: "https://youtzmedia.id",
    description:
      "Portal media kreatif dan informasi kepemudaan di bawah ekosistem PT Kreasi Potensi Indonesia tempat saya memimpin operasional redaksi serta strategi konten.",
    note: "Preview interaktif langsung ukuran desktop (1520px) dari youtzmedia.id.",
    links: [{ href: "https://youtzmedia.id", label: "Kunjungi youtzmedia.id ↗" }],
  },
  {
    title: "International Youth Potential Summit",
    role: "CEO Governance · Youth Ranger Indonesia",
    address: "iyps-yri.org",
    url: "https://www.iyps-yri.org/about",
    description:
      "Platform konferensi kepemudaan internasional yang dikelola Youth Ranger Indonesia bersama mitra regional. Nawwa turut mengawal tata kelola program dalam perannya sebagai CEO Governance.",
    note: "Platform resmi International Youth Potential Summit.",
    previewImage: publicAsset("/assets/iyps-homepage-preview.png"),
    links: [{ href: "https://www.iyps-yri.org/about", label: "Kunjungi website IYPS ↗" }],
  },
];

export const ledgerRecords = [
  {
    year: "2025",
    category: "Publikasi Jurnal Ilmiah",
    title: "Penulis Utama · Jurnal AL-MANAR Vol. 14 No. 1 (hlm. 623-636)",
    detail:
      "Menerbitkan riset kuantitatif berjudul 'Pengaruh Terpaan Media Sosial Instagram @youthranger.id Terhadap Partisipasi Rangers dalam Kegiatan Youth Ranger Indonesia', ditambah riset analisis konten Reels komunitas (@iympack.id).",
  },
  {
    year: "2024–2025",
    category: "Corporate Branding",
    title: "Company Branding Team · Surya Sumatera Group",
    detail:
      "Berkarier di industri perhiasan lab-grown untuk memperkuat identitas korporat, strategi komunikasi merek, dan materi branding perusahaan.",
  },
  {
    year: "2024",
    category: "Delegasi Internasional",
    title: "Delegasi International Youth Symposium 2024",
    detail:
      "Terpilih mewakili mahasiswa dalam forum kepemimpinan internasional bertema 'Empowering Youth Leader for Global Change'.",
  },
  {
    year: "2023",
    category: "Inovasi & Penyiaran Nasional",
    title: "Finalis PKM-VGK ('Sexpace') & Juara Harapan 3 News Anchor Nasional",
    detail:
      "Menjadi Finalis Program Kreativitas Mahasiswa Video Gagasan Konstruktif (proyek Sexpace) serta meraih Juara Harapan 3 cabang News Anchor pada Kompetisi Nasional FIS UNJ 2023.",
  },
  {
    year: "2022",
    category: "Penghargaan Sinema",
    title: "Juara 3 Festival Film Sosiologi UNJ",
    detail:
      "Meraih penghargaan tingkat universitas pada ajang Festival Film Sosiologi yang diselenggarakan oleh BEMP Sosiologi Universitas Negeri Jakarta.",
  },
] as const;

export const mediaHighlights = [
  {
    outlet: "detikEdu",
    date: "13 Oktober 2025",
    title: "Cerita Nawwa lulus dari UNJ dan langsung menjalankan peran manajerial",
    summary: "Liputan tentang manajemen waktu, pengalaman kerja, dan peran kepemimpinan Nawwa setelah lulus.",
    image: publicAsset("/assets/media-detik.jpg"),
    imageAlt: "Potret Nawwa pada liputan detikEdu",
    url: "https://www.detik.com/edu/edutainment/d-8158287/cerita-wisudawan-terbaik-unj-lulus-langsung-jadi-manager-apa-tipsnya/amp",
  },
  {
    outlet: "Dompet Dhuafa",
    date: "23 Desember 2025",
    title: "Youth Ranger Indonesia salurkan donasi untuk Sumatra",
    summary: "Dompet Dhuafa meliput penyaluran Rp128.691.799 oleh YRI dan peran Nawwa sebagai CEO Representative Governance.",
    image: publicAsset("/assets/media-dompet-dhuafa.jpg"),
    imageAlt: "Tim Youth Ranger Indonesia bersama Dompet Dhuafa menunjukkan donasi untuk Sumatra",
    url: "https://www.dompetdhuafa.org/youth-ranger-indonesia-bergerak-bareng-dompet-dhuafa-salurkan-donasi-untuk-sumatra/",
  },
  {
    outlet: "Universitas Negeri Jakarta",
    date: "7 Oktober 2025",
    title: "Dhiya Nawwariyah: disiplin waktu di tengah kuliah dan aktivitas organisasi",
    summary: "UNJ mengulas perjalanan Nawwa membagi waktu antara studi, pekerjaan, dan kegiatan sosial.",
    image: publicAsset("/assets/media-unj.jpg"),
    imageAlt: "Nawwa saat wisuda Universitas Negeri Jakarta",
    url: "https://unj.ac.id/dhiya-nawwariyah-wisudawati-terbaik-fish-unj-2025-yang-terapkan-disiplin-waktu-dan-tekad-belajar-yang-kokoh/",
  },
] as const;

export const additionalPress = [
  {
    outlet: "FIS UNJ",
    title: "FISMEDITION 2.0: FIS Media Center ajak mahasiswa belajar jurnalistik masa depan dengan AI",
    url: "https://fish.unj.ac.id/en/fismedition-2-0-fis-media-center-ajak-mahasiswa-belajar-jurnalistik-masa-depan-dengan-ai-di-hari-batik-nasional/",
  },
  {
    outlet: "Youth Ranger Indonesia",
    title: "Government Visit ke Kementerian Pariwisata",
    url: "https://youthrangerindonesia.com/artikel/eksplorasi-pariwisata-indonesia-youth-ranger-indonesia-kembali-menghadirkan-government-visit-ke-kementerian-pariwisata",
  },
  {
    outlet: "Youth Ranger Indonesia",
    title: "Youth Empowerment Festival: menggali potensi, merayakan budaya",
    url: "https://youthrangerindonesia.com/artikel/youth-empowerment-festival-menggali-potensi-merayakan-budaya-semarak-hut-youth-ranger-indonesia-ketujuh",
  },
  {
    outlet: "Humas UNJ",
    title: "Dhiya Nawwariyah raih IP 4.00",
    url: "https://humas-unj.com/2024/01/25/sejumlah-mahasiswa-prodi-humas-digital-raih-ip-4-00/",
  },
  {
    outlet: "Humas UNJ",
    title: "Tim PKM-VGK UNJ kenalkan inovasi gagasan Sexpace",
    url: "https://humas-unj.com/2023/07/26/gelar-monev-1-tim-pkm-vgk-unj-kenalkan-inovasi-gagasan-sexpace/",
  },
  {
    outlet: "Youth Ranger Indonesia",
    title: "YRI, AYO ASEAN & AYO Thailand gelar International Conference di Bangkok",
    url: "https://youthrangerindonesia.com/artikel/youth-ranger-indonesia-gandeng-ayo-asean-ayo-thailand-gelar-international-conference-di-bangkok",
  },
] as const;
