import {
  additionalPress,
  collaborationProjects,
  creativePortfolioLinks,
  experienceHighlights,
  heroHighlights,
  leadershipPillars,
  ledgerRecords,
  manifestoText,
  mediaHighlights,
  otherRoles,
  skills,
  toolsAndLanguages,
  profile,
  showcaseSites,
  ventures,
} from "@/data/nawwa";

export const siteSections = [
  { id: "hero", label: "Beranda" },
  { id: "profil", label: "Profil & sorotan" },
  { id: "in-charge", label: "Peran manajerial" },
  { id: "portofolio", label: "Website" },
  { id: "rekam-jejak", label: "Rekam jejak & berita" },
  { id: "kontak", label: "Kontak" },
] as const;

export const defaultSiteContent = {
  profile: { ...profile },
  profilePhoto: "/assets/nawwa-studio-portrait.png",
  heroHighlights: heroHighlights.map((item) => ({ ...item })),
  manifestoText,
  leadershipPillars: [...leadershipPillars],
  ventures: JSON.parse(JSON.stringify(ventures)) as typeof ventures[number][],
  showcaseSites: JSON.parse(JSON.stringify(showcaseSites)) as typeof showcaseSites[number][],
  ledgerRecords: JSON.parse(JSON.stringify(ledgerRecords)) as typeof ledgerRecords[number][],
  mediaHighlights: JSON.parse(JSON.stringify(mediaHighlights)) as typeof mediaHighlights[number][],
  additionalPress: JSON.parse(JSON.stringify(additionalPress)) as typeof additionalPress[number][],
  otherRoles: JSON.parse(JSON.stringify(otherRoles)) as typeof otherRoles[number][],
  collaborationProjects: [...collaborationProjects],
  creativePortfolioLinks: JSON.parse(JSON.stringify(creativePortfolioLinks)) as typeof creativePortfolioLinks[number][],
  experienceHighlights: JSON.parse(JSON.stringify(experienceHighlights)) as typeof experienceHighlights[number][],
  skills: [...skills],
  toolsAndLanguages: [...toolsAndLanguages],
  sectionOrder: siteSections.map((section) => section.id),
  hiddenSections: [] as string[],
  sectionCopy: {
    heroKicker: "PORTOFOLIO · NAWWARIYAH DHIYA",
    heroRoleSuffix: "S.Tr.I.Kom",
    heroRoles: ["Managerial", "Entrepreneur", "Business Development", "Creative Strategy", "Digital Creator"],
    heroPrimaryAction: "Lihat Peran Saya",
    heroSecondaryAction: "Mari Berkolaborasi",
    manifestoTitle: "Bagaimana saya memegang kendali dan menggerakkan organisasi.",
    manifestoEyebrow: "Managerial Philosophy",
    venturesEyebrow: "How I'm In Charge",
    venturesTitle: "Kisah dan kendali manajerial di setiap entitas.",
    venturesDescription: "Empat entitas lintas industri tempat saya memegang tanggung jawab utama atas tata kelola, operasional, dan arah merek.",
    showcaseEyebrow: "Connected Platforms",
    showcaseTitle: "Platform resmi yang saya kelola bersama tim.",
    showcaseDescription: "Jelajahi langsung halaman web dan kanal publikasi organisasi tempat saya bertugas.",
    recordsEyebrow: "Academic & Recognition",
    recordsTitle: "Landasan akademik, branding, dan kontribusi publik.",
    mediaEyebrow: "Liputan publik",
    mediaTitle: "Sorotan Media",
    mediaDescription: "Beberapa cerita tentang perjalanan dan kerja kolaboratif saya, langsung dari sumbernya.",
    contactEyebrow: "Direct Executive Contact",
    contactTitle: "Mari berdiskusi untuk kemitraan atau peran strategis.",
    contactDescription: "Terbuka untuk kolaborasi organisasi, konsultasi operasional brand, kemitraan media, maupun undangan pembicara.",
    academicFeatureTitle: "Latar akademik yang mendukung kerja strategis.",
    academicFeatureDescription: "Lulus dari Program Studi D4 Hubungan Masyarakat dan Komunikasi Digital FISH UNJ. Latar pendidikan ini menjadi fondasi komunikasi publik, strategi digital, dan pengembangan brand.",
    academicNoteEyebrow: "Di balik rekam jejak",
    academicNoteTitle: "Riset yang bergerak menjadi aksi.",
    academicNoteDescription: "Bekal komunikasi digital dan pengalaman organisasi saya bawa ke setiap keputusan strategis, kerja tim, dan pengembangan brand.",
  },
  appearance: {
    paper: "#fff9fb",
    ink: "#075b38",
    muted: "#315a45",
    line: "#eabbd0",
    accent: "#ff0e6b",
    lime: "#cfea43",
  },
};

export type SiteContent = typeof defaultSiteContent;

export function cloneSiteContent(content: SiteContent = defaultSiteContent): SiteContent {
  return JSON.parse(JSON.stringify(content)) as SiteContent;
}

export function normalizeSiteContent(value: unknown): SiteContent {
  const input = value && typeof value === "object" ? (value as Partial<SiteContent>) : {};
  const fallback = cloneSiteContent();
  return {
    ...fallback,
    ...input,
    profile: { ...fallback.profile, ...(input.profile ?? {}) },
    sectionOrder: Array.isArray(input.sectionOrder) ? input.sectionOrder : fallback.sectionOrder,
    hiddenSections: Array.isArray(input.hiddenSections) ? input.hiddenSections : fallback.hiddenSections,
    sectionCopy: { ...fallback.sectionCopy, ...(input.sectionCopy ?? {}) },
    appearance: { ...fallback.appearance, ...(input.appearance ?? {}) },
    heroHighlights: Array.isArray(input.heroHighlights) ? input.heroHighlights : fallback.heroHighlights,
    leadershipPillars: Array.isArray(input.leadershipPillars) ? input.leadershipPillars : fallback.leadershipPillars,
    ventures: Array.isArray(input.ventures) ? input.ventures : fallback.ventures,
    showcaseSites: Array.isArray(input.showcaseSites) ? input.showcaseSites : fallback.showcaseSites,
    ledgerRecords: Array.isArray(input.ledgerRecords) ? input.ledgerRecords : fallback.ledgerRecords,
    mediaHighlights: Array.isArray(input.mediaHighlights) ? input.mediaHighlights : fallback.mediaHighlights,
    additionalPress: Array.isArray(input.additionalPress) ? input.additionalPress : fallback.additionalPress,
    otherRoles: Array.isArray(input.otherRoles) ? input.otherRoles : fallback.otherRoles,
    collaborationProjects: Array.isArray(input.collaborationProjects) ? input.collaborationProjects : fallback.collaborationProjects,
    creativePortfolioLinks: Array.isArray(input.creativePortfolioLinks) ? input.creativePortfolioLinks : fallback.creativePortfolioLinks,
    experienceHighlights: Array.isArray(input.experienceHighlights) ? input.experienceHighlights : fallback.experienceHighlights,
    skills: Array.isArray(input.skills) ? input.skills : fallback.skills,
    toolsAndLanguages: Array.isArray(input.toolsAndLanguages) ? input.toolsAndLanguages : fallback.toolsAndLanguages,
  } as SiteContent;
}
