import { publicAsset } from "@/data/assets";

export type VentureId = "youtz" | "mutawwifmu" | "yri" | "iyps" | "pryvo" | "nexthour";

export interface VentureStory {
  id: VentureId;
  index: string;
  organization: string;
  role: string;
  category: "Venture & Media" | "Governance & Sosial" | "Operasional & Brand" | "Productivity Products";
  logo?: string;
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
  linkedin: "https://www.linkedin.com/in/dhiya-nawwariyah-a88bb422a",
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
    value: "2,000+",
    label: "Creative Works Delivered",
  },
  {
    value: "500+",
    label: "Professional Collaborations",
  },
  {
    value: "3M+",
    label: "Digital Audience Reach",
  },
  {
    value: "5+ Years",
    label: "Leadership Experience",
  },
] as const;

export const manifestoText =
  "Building brands, leading people & creating impact.";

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
    id: "youtz",
    index: "01",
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
{
    id: "mutawwifmu",
    index: "02",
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
    id: "yri",
    index: "03",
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
    id: "iyps",
    index: "04",
    organization: "International Youth Potential Summit (IYPS)",
    role: "Advisor",
    category: "Governance & Sosial",
    period: "Advisor · International",
    headline: "Helping young leaders connect global perspectives with practical ideas.",
    summary: "IYPS is a youth platform for policy thinking, international exposure, fieldwork, and digital innovation.",
    inCharge: ["Serving as an advisor to the International Youth Potential Summit.", "Supporting a platform that connects young leaders with international forums and practical learning."],
    storyChallenge: "Young people need opportunities to explore global challenges while staying connected to local realities.",
    storyExecution: "I contribute as an advisor to IYPS, a youth platform that combines international forums, policy research, fieldwork, and digital innovation.",
    impact: "IYPS reports 800+ youth leaders trained and three international summits held.",
    website: "https://www.iyps-yri.org/",
    websiteLabel: "Explore IYPS ↗",
    profileUrl: "https://www.instagram.com/iyps.yri/",
    profileLabel: "Instagram IYPS ↗",
    logo: "/assets/logo-iyps-user.png",
    accent: "magenta",
  },
  {
    id: "pryvo",
    index: "05",
    organization: "Pryvo.id",
    role: "COO",
    category: "Venture & Media",
    period: "Coming soon",
    headline: "Coming soon.",
    summary: "More details about Pryvo will be shared soon.",
    inCharge: ["More details coming soon."],
    storyChallenge: "More details coming soon.",
    storyExecution: "More details coming soon.",
    impact: "More information will be announced soon.",
    website: "https://pryvo.id/id",
    websiteLabel: "Visit Pryvo ↗",
    logo: "/assets/logo-pryvo.png",
    accent: "lime",
  },
{
    id: "nexthour",
    index: "06",
    organization: "nexthour",
    role: "Founder & CEO",
    category: "Productivity Products",
    period: "Coming soon",
    headline: "Coming soon.",
    summary: "Nexthour is a productivity product by Nawwa. More details will be shared soon.",
    inCharge: [
      "Merumuskan visi bisnis, positioning layanan, serta peta jalan pengembangan.",
      "Mengorkestrasi kerja lintas fungsi agar target eksekusi tercapai tepat waktu.",
      "Memimpin negosiasi strategis dan representasi utama di hadapan mitra.",
    ],
    storyChallenge:
      "Membangun entitas baru membutuhkan kejelasan posisi di pasar sekaligus disiplin eksekusi agar ide tidak berhenti sebagai konsep.",
    storyExecution:
      "Sebagai Founder & CEO, saya menyusun kerangka kerja operasional sejak awal, menetapkan standar kualitas output tim, dan turun langsung mengawal komunikasi dengan mitra strategis pertama.",
    impact: "Product details and launch updates are coming soon.",
    accent: "lime",
    profileUrl: "https://www.instagram.com/nexthour.co/",
    profileLabel: "Instagram nexthour ↗",
  }
];
export const otherRoles: OtherRole[] = [
  { organization: "Youtz Community Hub", role: "Managing Director", status: "Aktif", logo: "/assets/logo-youtz-community-hub.webp" },
  { organization: "Public Figure Hub", role: "Managing Director", status: "Aktif", logo: "/assets/logo-public-figure-hub.webp" },
  { organization: "Youtz Management", role: "Ekosistem Youtz", status: "Aktif", logo: "/assets/logo-youtz-management.webp" },
  { organization: "jamtayang.co", role: "Speaker", status: "Segera hadir", website: "https://jamtayang.co" },
];

export const collaborationProjects = [
  "Musikal Nada-Nada Cinta", "Mutawwifmu × Jago Syariah", "On Stage Academy (OSA)",
  "Indonesia Emas Mengabdi · Lombok", "International Youth Potential Summit · Malaysia",
  "Rukun Fest", "International Kingdom", "PKM-VGK · Sexpace", "With Allah · Logo & Brand Guideline",
];

export const collaboratorLogos = [
  {
    "name": "On Stage Academy",
    "logo": "/assets/network/on-stage-academy.webp"
  },
  {
    "name": "Musikal Nada-Nada Cinta",
    "logo": "/assets/network/musikal-nada-nada-cinta.webp"
  },
  {
    "name": "Jago Syariah",
    "logo": "/assets/network/jago-syariah.webp"
  },
  {
    "name": "Mutawwifmu",
    "logo": "/assets/network/mutawwifmu.webp"
  },
  {
    "name": "International Kingdom",
    "logo": "/assets/network/international-kingdom.webp"
  },
  {
    "name": "Tempo Scan",
    "logo": "/assets/network/tempo-scan.webp"
  },
  {
    "name": "ParagonCorp",
    "logo": "/assets/network/paragoncorp.webp"
  },
  {
    "name": "Dibimbing",
    "logo": "/assets/network/dibimbing.webp"
  },
  {
    "name": "Gentem Group",
    "logo": "/assets/network/gentem-group.webp"
  },
  {
    "name": "Indonesia Emas Mengabdi",
    "logo": "/assets/network/indonesia-emas-mengabdi.webp"
  },
  {
    "name": "Dompet Dhuafa",
    "logo": "/assets/network/dompet-dhuafa.webp"
  },
  {
    "name": "International Labour Organization",
    "logo": "/assets/network/international-labour-organization.webp"
  },
  {
    "name": "KemenPPPA",
    "logo": "/assets/network/kemenpppa.webp"
  },
  {
    "name": "Kemenpora",
    "logo": "/assets/network/kemenpora.webp"
  },
  {
    "name": "Google",
    "logo": "/assets/network/google.webp"
  },
  {
    "name": "Ekraf",
    "logo": "/assets/network/ekraf.webp"
  },
  {
    "name": "PKM",
    "logo": "/assets/network/pkm.webp"
  },
  {
    "name": "Ambiverse Foundation",
    "logo": "/assets/network/ambiverse-foundation.webp"
  },
  {
    "name": "Womanhub",
    "logo": "/assets/network/womanhub.webp"
  },
  {
    "name": "Menara Syariah",
    "logo": "/assets/network/menara-syariah.webp"
  },
  {
    "name": "Oxygena Wellness",
    "logo": "/assets/network/oxygena-wellness.webp"
  },
  {
    "name": "ASEAN Youth Organization",
    "logo": "/assets/network/asean-youth-organization.webp"
  },
  {
    "name": "Kementerian Pariwisata",
    "logo": "/assets/network/kementerian-pariwisata.webp"
  },
  {
    "name": "Pijar Foundation",
    "logo": "/assets/network/pijar-foundation.webp"
  },
  {
    "name": "Kitabisa",
    "logo": "/assets/network/kitabisa.webp"
  },
  {
    "name": "Cakrawala University",
    "logo": "/assets/network/cakrawala-university.webp"
  },
  {
    "name": "Kementerian Pertanian",
    "logo": "/assets/network/kementerian-pertanian.webp"
  },
  {
    "name": "TrashRanger.id",
    "logo": "/assets/network/trashranger-id.webp"
  },
  {
    "name": "Duta Potensi",
    "logo": "/assets/network/duta-potensi.webp"
  },
  {
    "name": "PPIDK Asiania",
    "logo": "/assets/network/ppidk-asiania.webp"
  },
  {
    "name": "Nasaruddin Umar Office",
    "logo": "/assets/network/nasaruddin-umar-office.webp"
  }
];

export const selectedProjects = [
  { period: "2026", title: "Musikal Nada-Nada Cinta", detail: "Active creative campaign project." },
  { period: "2026", title: "Mutawwifmu × Jago Syariah", detail: "Brand collaboration campaign." },
  { period: "Active", title: "On Stage Academy (OSA)", detail: "Ongoing project in my professional portfolio." },
  { period: "2024", title: "Indonesia Emas Mengabdi · Lombok", detail: "Graphic Design & Creative Leader · audience grew from 10K to 40K+." },
  { period: "2023–2024", title: "International Youth Potential Summit · Malaysia", detail: "Graphic Design & Creative Leader · 30+ designs in one month." },
  { period: "2023", title: "PKM-VGK · Sexpace", detail: "Video Editor, Director & Talent · national grant recipient." },
  { period: "Selected project", title: "Rukun Fest", detail: "Featured in Nawwa’s professional project portfolio." },
  { period: "Selected project", title: "International Kingdom", detail: "Featured in Nawwa’s professional project portfolio." },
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
  { year: "2025", category: "Award", title: "Best Applied Bachelor’s Graduate", detail: "Faculty of Social Sciences and Law, Universitas Negeri Jakarta." },
  { year: "2024", category: "Award", title: "Best Chief (Leader)", detail: "Youth Ranger Indonesia." },
  { year: "2023", category: "Grant", title: "National PKM-VGK Grant", detail: "Kemendikbudristek." },
  { year: "2023", category: "Recognition", title: "Third Honourable Mention · News Anchor", detail: "Komnas FIS." },
  { year: "2022", category: "Recognition", title: "Third Place · National Film Festival", detail: "National Sociology Film Festival." },
  { year: "2024", category: "Mentorship", title: "Workshop Presenter & Mentor", detail: "Innovative Design Platform Development and YRI Sumatera 2 graphic design mentoring." },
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
