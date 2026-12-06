"use client";

import { useCallback, useEffect, useState, useId } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentProvider";
import { cloneSiteContent, normalizeSiteContent, siteSections, type SiteContent } from "@/data/siteContent";
import "./juice.css";

type EditorTab = "konten" | "urutan" | "tautan" | "berita";
const tabMeta: { id: EditorTab; target: string; label: string; icon: string }[] = [
  { id: "konten", target: "sec-konten", label: "Konten", icon: "M3 10.5 12 3l9 7.5M5 9.5V20h14V9.5" },
  { id: "urutan", target: "sec-urutan", label: "Urutan", icon: "M3 4h18v16H3zM9 4v16" },
  { id: "tautan", target: "sec-tautan", label: "Website", icon: "M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" },
  { id: "berita", target: "sec-berita", label: "Berita", icon: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h6" },
];
const adminApi = "https://managerialnawwa-admin-api.vercel.app/api/github";
type GithubConnection = { accessToken: string; refreshToken: string; expiresAt: number; refreshExpiresAt: number; login: string };

const fieldLabels: Record<string, string> = {
  year: "Tahun", category: "Kategori", title: "Judul", detail: "Keterangan", outlet: "Sumber berita", date: "Tanggal",
  summary: "Ringkasan", image: "Tautan gambar", imageAlt: "Deskripsi gambar", url: "Tautan berita", value: "Angka sorotan", label: "Keterangan singkat",
  organization: "Nama organisasi", name: "Nama mitra", role: "Jabatan", period: "Periode", headline: "Judul peran", inCharge: "Tanggung jawab (satu per baris)",
  storyChallenge: "Tantangan", storyExecution: "Langkah yang dilakukan", impact: "Dampak", website: "Website organisasi", websiteLabel: "Teks tautan website",
  profileUrl: "Tautan profil tambahan", profileLabel: "Teks tautan tambahan", address: "Alamat website", description: "Deskripsi", note: "Catatan preview",
  status: "Status", instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", logo: "Logo resmi (opsional)",
  previewImage: "Gambar pratinjau", links: "Tautan tambahan", href: "Alamat tautan", id: "ID bagian", index: "Nomor urutan", accent: "Warna kartu",
};
const internalFields = new Set(["id", "index", "accent"]);
const sectionCopyLabels: Record<string, string> = {
  heroKicker: "Teks kecil di atas judul utama", heroRoleSuffix: "Gelar setelah nama", heroPrimaryAction: "Tombol utama", heroSecondaryAction: "Tombol kedua",
  manifestoTitle: "Judul bagian About Me", manifestoEyebrow: "Label kecil bagian About Me", impactEyebrow: "Label Impact in Numbers", aboutIntro: "Paragraf perkenalan", aboutBody: "Cerita pendek tentang cara kerja", aboutIndustries: "Bidang industri yang pernah dikerjakan", aboutJourneyLink: "Teks tautan perjalanan profesional", venturesEyebrow: "Label kecil bagian Peran",
  venturesTitle: "Judul bagian Peran", venturesDescription: "Pengantar bagian Peran", showcaseEyebrow: "Label kecil bagian Website",
  showcaseTitle: "Judul bagian Website", showcaseDescription: "Pengantar bagian Website", recordsEyebrow: "Label kecil bagian Rekam Jejak",
  recordsTitle: "Judul bagian Rekam Jejak", mediaEyebrow: "Label kecil bagian Berita", mediaTitle: "Judul bagian Berita",
  mediaDescription: "Pengantar bagian Berita", contactEyebrow: "Label kecil bagian Kontak", contactTitle: "Judul bagian Kontak",
  contactDescription: "Pengantar bagian Kontak", academicFeatureTitle: "Judul sorotan pendidikan", academicFeatureDescription: "Keterangan sorotan pendidikan",
  expertiseEyebrow: "Label bagian keahlian", expertiseTitle: "Judul bagian keahlian", expertiseDescription: "Pengantar bagian keahlian",
  academicNoteEyebrow: "Label kecil catatan profil", academicNoteTitle: "Judul catatan profil", academicNoteDescription: "Keterangan catatan profil",
};

function Field({ label, value, onChange, rows = 1, hint }: { label: string; value: string; onChange: (value: string) => void; rows?: number; hint?: string }) {
  const id = useId();
  return <div className="field-box"><label htmlFor={id}>{label}</label>{rows > 1 ? <textarea id={id} rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /> : <input id={id} type="text" value={value} onChange={(event) => onChange(event.target.value)} />}{hint && <div className="field-hint">{hint}</div>}</div>;
}

function makeBlank(value: unknown): unknown {
  if (Array.isArray(value)) return value.length && typeof value[0] === "object" ? [makeBlank(value[0])] : [""];
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, internalFields.has(key) ? item : makeBlank(item)]));
  return typeof value === "string" ? "" : value;
}

function FriendlyListEditor({ title, value, onChange, help }: { title: string; value: unknown; onChange: (next: unknown[]) => void; help: string }) {
  const items = Array.isArray(value) ? value : [];
  const updateItem = (index: number, next: unknown) => onChange(items.map((item, itemIndex) => itemIndex === index ? next : item));
  const moveItem = (index: number, offset: number) => { const next = [...items]; const target = index + offset; if (target >= 0 && target < next.length) [next[index], next[target]] = [next[target], next[index]]; onChange(next); };
  const addItem = () => {
    const blank = items.length ? makeBlank(items[0]) : "";
    if (blank && typeof blank === "object" && !Array.isArray(blank)) {
      const record = { ...(blank as Record<string, unknown>) };
      if (typeof record.id === "string") record.id = `custom-${Date.now()}`;
      if (typeof record.index === "string") record.index = String(items.length + 1).padStart(2, "0");
      onChange([...items, record]);
      return;
    }
    onChange([...items, blank]);
  };
  return <section className="editor-group friendly-list"><div className="group-label"><span>{title}</span></div><p className="editor-help">{help}</p>
    {items.map((item, index) => <article className="friendly-card" key={index}><header className="friendly-card-head"><strong>{typeof item === "string" ? `${title} ${index + 1}` : String((item as Record<string, unknown>).title || (item as Record<string, unknown>).organization || (item as Record<string, unknown>).outlet || `${title} ${index + 1}`)}</strong><div className="friendly-card-actions"><button type="button" className="small-action" disabled={index === 0} onClick={() => moveItem(index, -1)} aria-label={`Pindahkan item ${index + 1} ke atas`}>↑</button><button type="button" className="small-action" disabled={index === items.length - 1} onClick={() => moveItem(index, 1)} aria-label={`Pindahkan item ${index + 1} ke bawah`}>↓</button><button type="button" className="small-action" onClick={() => { if (window.confirm(`Hapus item “${typeof item === "string" ? item : String((item as Record<string, unknown>).title || (item as Record<string, unknown>).organization || title)}”?`)) onChange(items.filter((_, itemIndex) => itemIndex !== index)); }}>Hapus</button></div></header>
      {typeof item === "string" ? <Field label="Teks" value={item} onChange={(text) => updateItem(index, text)} /> : <div className="friendly-fields">{Object.entries(item as Record<string, unknown>).filter(([key]) => !internalFields.has(key)).map(([key, fieldValue]) => {
        const label = fieldLabels[key] || key;
        if (Array.isArray(fieldValue) && fieldValue.every((entry) => typeof entry === "string")) return <Field key={key} label={label} value={fieldValue.join("\n")} hint="Tulis satu item per baris." rows={3} onChange={(text) => updateItem(index, { ...(item as object), [key]: text.split("\n").filter(Boolean) })} />;
        if (Array.isArray(fieldValue)) return <div className="nested-list" key={key}><p className="editor-help">{label}</p>{fieldValue.map((nested, nestedIndex) => <div className="nested-item" key={nestedIndex}>{Object.entries(nested as Record<string, unknown>).map(([nestedKey, nestedValue]) => <Field key={nestedKey} label={fieldLabels[nestedKey] || nestedKey} value={String(nestedValue ?? "")} onChange={(text) => updateItem(index, { ...(item as object), [key]: fieldValue.map((entry, entryIndex) => entryIndex === nestedIndex ? { ...(entry as object), [nestedKey]: text } : entry) })} />)}<button type="button" className="small-action" onClick={() => updateItem(index, { ...(item as object), [key]: fieldValue.filter((_, entryIndex) => entryIndex !== nestedIndex) })}>Hapus tautan</button></div>)}<button type="button" className="small-action" onClick={() => updateItem(index, { ...(item as object), [key]: [...fieldValue, fieldValue.length ? makeBlank(fieldValue[0]) : { href: "", label: "" }] })}>Tambah tautan</button></div>;
        const rows = /description|summary|detail|headline|execution|challenge|impact|note|inCharge/i.test(key) ? 3 : 1;
        return <Field key={key} label={label} value={String(fieldValue ?? "")} rows={rows} onChange={(text) => updateItem(index, { ...(item as object), [key]: text })} />;
      })}</div>}
    </article>)}
    <button type="button" className="small-action" onClick={addItem}>+ Tambah {title.toLowerCase()}</button>
  </section>;
}

function move<T>(list: T[], index: number, offset: number) {
  const next = [...list];
  const target = index + offset;
  if (target < 0 || target >= next.length) return next;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

export default function AdminEditor() {
  const publishedContent = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(() => cloneSiteContent());
  const [ready, setReady] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [activeTab, setActiveTab] = useState<EditorTab>("konten");
  const [previewActive, setPreviewActive] = useState(true);
  const [message, setMessage] = useState("");
  const [noticeType, setNoticeType] = useState<"success" | "error" | "">("");
  const [connection, setConnection] = useState<GithubConnection | null>(null);
  const [showConnectDialog, setShowConnectDialog] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [remoteSha, setRemoteSha] = useState("");

  const ensureFreshConnection = useCallback(async (current: GithubConnection): Promise<GithubConnection> => {
    if (current.expiresAt > Date.now() + 60_000) return current;
    const response = await fetch(`${adminApi}/oauth/refresh`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: current.refreshToken }),
    });
    const data = await response.json();
    if (!response.ok || !data.accessToken) throw new Error(data.error || "Sesi GitHub berakhir. Sambungkan kembali.");
    const next = { ...current, accessToken: data.accessToken, refreshToken: data.refreshToken, expiresAt: Date.now() + data.expiresIn * 1000, refreshExpiresAt: Date.now() + data.refreshTokenExpiresIn * 1000 };
    localStorage.setItem("managerial-nawwa-github-connection", JSON.stringify(next));
    setConnection(next);
    return next;
  }, []);

  const loadRemoteContent = useCallback(async (current: GithubConnection, allowRefresh = false) => {
    let active = current;
    let response = await fetch(`${adminApi}/content`, { headers: { Authorization: `Bearer ${active.accessToken}` } });
    if (response.status === 401 && allowRefresh) {
      active = await ensureFreshConnection(active);
      response = await fetch(`${adminApi}/content`, { headers: { Authorization: `Bearer ${active.accessToken}` } });
    }
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || "Tidak dapat memuat konten GitHub.");
    setRemoteSha(result.sha);
    let hasLocalDraft = false;
    try { hasLocalDraft = Boolean(localStorage.getItem("managerial-nawwa-admin-draft")); } catch { /* ignore */ }
    if (!hasLocalDraft) setDraft(normalizeSiteContent(result.content));
  }, [ensureFreshConnection]);

  useEffect(() => {
    if (!ready) {
      let saved: string | null = null;
      try { saved = localStorage.getItem("managerial-nawwa-admin-draft"); } catch { /* Browser storage may be unavailable. */ }
      if (saved) {
        try { setDraft(normalizeSiteContent(JSON.parse(saved))); setDirty(true); } catch { setDraft(normalizeSiteContent(publishedContent)); }
      } else setDraft(normalizeSiteContent(publishedContent));
      setReady(true);
    }
  }, [ready, publishedContent]);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("managerial-nawwa-admin-draft", JSON.stringify(draft)); } catch { /* Editing still works without local persistence. */ }
    try { sessionStorage.setItem("managerial-nawwa-admin-preview", JSON.stringify(draft)); } catch { /* The preview iframe also receives drafts by postMessage. */ }
    document.querySelector<HTMLIFrameElement>("#sitePreview")?.contentWindow?.postMessage({ type: "managerial-nawwa:preview", content: draft }, window.location.origin);
  }, [draft, ready]);

  useEffect(() => {
    const finishConnect = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== "managerial-nawwa:github-connected") return;
      const payload = event.data.payload as Record<string, unknown>;
      if (!payload?.accessToken || payload.login !== "managerialnawwa") {
        setMessage(String(payload?.error || "Tidak bisa memverifikasi akun GitHub."));
        setNoticeType("error");
        return;
      }
      const next: GithubConnection = {
        accessToken: String(payload.accessToken),
        refreshToken: String(payload.refreshToken || ""),
        expiresAt: Date.now() + Number(payload.expiresIn || 28800) * 1000,
        refreshExpiresAt: Date.now() + Number(payload.refreshTokenExpiresIn || 15552000) * 1000,
        login: "managerialnawwa",
      };
      localStorage.setItem("managerial-nawwa-github-connection", JSON.stringify(next));
      setConnection(next);
      setShowConnectDialog(false);
      setMessage("GitHub tersambung. Draf situs siap dipublikasikan.");
      setNoticeType("success");
      loadRemoteContent(next).catch((error: Error) => { setMessage(error.message); setNoticeType("error"); });
    };
    window.addEventListener("message", finishConnect);
    return () => window.removeEventListener("message", finishConnect);
  }, [loadRemoteContent]);

  useEffect(() => {
    if (!ready) return;
    let saved: string | null = null;
    try { saved = localStorage.getItem("managerial-nawwa-github-connection"); } catch { /* Ignore unavailable storage. */ }
    if (!saved) { setShowConnectDialog(true); return; }
    try {
      const stored = JSON.parse(saved) as GithubConnection;
      setConnection(stored);
      loadRemoteContent(stored, true).catch(() => {
        setConnection(null);
        setShowConnectDialog(true);
      });
    } catch { setShowConnectDialog(true); }
  }, [ready, loadRemoteContent]);

  function updateDraft(change: (current: SiteContent) => SiteContent) {
    setDraft((current) => change(current));
    setDirty(true);
    setMessage("");
    setNoticeType("");
  }

  function updateProfile(key: keyof SiteContent["profile"], value: string) {
    updateDraft((current) => ({ ...current, profile: { ...current.profile, [key]: value } }));
  }

  function updateCopy(key: Exclude<keyof SiteContent["sectionCopy"], "heroRoles">, value: string) {
    updateDraft((current) => ({ ...current, sectionCopy: { ...current.sectionCopy, [key]: value } }));
  }

  function updateArray<K extends "heroHighlights" | "leadershipPillars" | "ventures" | "showcaseSites" | "ledgerRecords" | "mediaHighlights" | "additionalPress" | "otherRoles" | "collaborationProjects" | "collaboratorLogos" | "selectedProjects" | "creativePortfolioLinks" | "experienceHighlights" | "skills" | "toolsAndLanguages" | "coreExpertise">(key: K, value: unknown) {
    updateDraft((current) => ({ ...current, [key]: value } as SiteContent));
  }

  function setTab(tab: EditorTab, target: string) {
    setActiveTab(tab);
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetDraft() {
    const fresh = normalizeSiteContent(publishedContent);
    setDraft(fresh);
    setDirty(false);
    try { localStorage.removeItem("managerial-nawwa-admin-draft"); } catch { /* ignore */ }
    setMessage("Draf dibuang. Pratinjau kembali ke konten yang dipublikasikan.");
    setNoticeType("success");
  }

  async function publish() {
    if (!connection) { setShowConnectDialog(true); return; }
    setPublishing(true);
    setMessage("");
    try {
      const active = await ensureFreshConnection(connection);
      const response = await fetch(`${adminApi}/content`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${active.accessToken}`, "Content-Type": "application/json" },
        body: JSON.stringify({ content: draft, baseSha: remoteSha }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Perubahan belum bisa dipublikasikan.");
      setRemoteSha(result.sha);
      setDirty(false);
      try { localStorage.removeItem("managerial-nawwa-admin-draft"); } catch { /* Published content is safe in memory. */ }
      setMessage("Perubahan sudah dikirim ke GitHub. Situs publik akan diperbarui setelah proses deploy selesai.");
      setNoticeType("success");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Publish gagal. Coba sambungkan GitHub kembali.");
      setNoticeType("error");
    } finally { setPublishing(false); }
  }

  function startConnect() {
    const popup = window.open(`${adminApi}/oauth/start`, "managerial-nawwa-github-connect", "popup,width=640,height=760");
    if (!popup) {
      setMessage("Popup diblokir browser. Izinkan popup untuk managerialnawwa.github.io lalu tekan Connect GitHub lagi.");
      setNoticeType("error");
      return;
    }
    setMessage("Selesaikan persetujuan GitHub di jendela yang terbuka.");
    setNoticeType("");
  }

  function disconnect() {
    localStorage.removeItem("managerial-nawwa-github-connection");
    setConnection(null);
    setShowConnectDialog(true);
  }

  return <div className="app-shell admin-app">
    <header className="topbar">
      <Link href="/" className="brand" aria-label="Kembali ke Managerial Nawwa"><div className="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 19V5L18 19V5" stroke="#ffffff" strokeWidth="2.4" /></svg></div><div className="brand-text"><strong>Managerial</strong><span>Nawwa</span></div></Link>
      <nav className="toolbar-nav" aria-label="Kategori editor">{tabMeta.map((tab, index) => <span key={tab.id} style={{ display: "contents" }}>{index > 0 && <span className="toolbar-sep" aria-hidden="true" />}<button type="button" className={`toolbar-tab ${activeTab === tab.id ? "is-active" : ""}`} onClick={() => setTab(tab.id, tab.target)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={tab.icon} /></svg>{tab.label}</button></span>)}</nav>
      <div className="topbar-actions"><div className="status-pill"><span className={`status-dot ${dirty ? "" : "is-saved"}`} /><span>{dirty ? "Draf tersimpan" : "Tidak ada perubahan"}</span></div><button type="button" className="preview-toggle" aria-pressed={previewActive} onClick={() => setPreviewActive((value) => !value)}><span className="switch-track"><span className="switch-knob" /></span><span>Pratinjau</span></button><button type="button" className="btn-publish" onClick={publish} disabled={publishing || !dirty}>{publishing ? "Mengunggah…" : "Terbitkan perubahan"}</button></div>
    </header>
    <main className="workspace">
      <section className="editor-pane" aria-label="Editor konten">
        <div className="editor-card">
          <div className="editor-header" id="sec-konten"><h1 className="editor-title">Editor Situs</h1><span className="editor-section-tag">managerialnawwa.github.io</span></div>
          <div className="admin-notice">Edit isi di sini, susun bagian, lalu lihat pratinjau di sebelah kanan. Draf tersimpan otomatis di perangkat ini.</div>
          {connection && <div className="admin-notice is-success" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>Terhubung sebagai @{connection.login}<button className="small-action" onClick={disconnect}>Putuskan</button></div>}
          {message && <div className={`admin-notice ${noticeType === "error" ? "is-error" : "is-success"}`} role="status">{message}</div>}
          <p className="group-label"><span>Identitas &amp; profil</span></p>
          <Field label="Nama" value={draft.profile.name} onChange={(value) => updateProfile("name", value)} />
          <Field label="Nama pendek" value={draft.profile.shortName} onChange={(value) => updateProfile("shortName", value)} />
          <Field label="Nama brand/handle" value={draft.profile.brandHandle} onChange={(value) => updateProfile("brandHandle", value)} />
          <Field label="Headline profesional" value={draft.profile.headline} onChange={(value) => updateProfile("headline", value)} />
          <Field label="Tautan website utama" value={draft.profile.siteUrl} onChange={(value) => updateProfile("siteUrl", value)} />
          <Field label="Deskripsi utama" value={draft.profile.tagline} onChange={(value) => updateProfile("tagline", value)} rows={3} />
          <Field label="Foto profil" hint="Tempel tautan gambar. Untuk gambar yang sudah ada di situs, gunakan alamat file gambar tersebut." value={draft.profilePhoto} onChange={(value) => updateDraft((current) => ({ ...current, profilePhoto: value }))} />
          <Field label="Email" value={draft.profile.email} onChange={(value) => updateProfile("email", value)} />
          <Field label="Nomor telepon" value={draft.profile.phone} onChange={(value) => updateProfile("phone", value)} />
          <Field label="Tautan WhatsApp" value={draft.profile.phoneHref} onChange={(value) => updateProfile("phoneHref", value)} />
          <Field label="LinkedIn" value={draft.profile.linkedin} onChange={(value) => updateProfile("linkedin", value)} />
          <Field label="Instagram" value={draft.profile.instagram} onChange={(value) => updateProfile("instagram", value)} />
          <Field label="Handle Instagram" value={draft.profile.instagramHandle} onChange={(value) => updateProfile("instagramHandle", value)} />
          <Field label="Tautan TikTok" value={draft.profile.tiktok} onChange={(value) => updateProfile("tiktok", value)} />
          <Field label="Handle TikTok" value={draft.profile.tiktokHandle} onChange={(value) => updateProfile("tiktokHandle", value)} />
          <Field label="Tautan Threads" value={draft.profile.threads} onChange={(value) => updateProfile("threads", value)} />
          <Field label="Handle Threads" value={draft.profile.threadsHandle} onChange={(value) => updateProfile("threadsHandle", value)} />
          <Field label="Judul kredensial akademik" value={draft.profile.credentialTitle} onChange={(value) => updateProfile("credentialTitle", value)} />
          <Field label="Detail kredensial akademik" value={draft.profile.credentialDetail} onChange={(value) => updateProfile("credentialDetail", value)} />
          <div className="editor-divider" />
          <p className="group-label"><span>Judul &amp; deskripsi bagian</span></p>
          {(Object.keys(draft.sectionCopy).filter((key) => key !== "heroRoles") as Exclude<keyof SiteContent["sectionCopy"], "heroRoles">[]).map((key) => <Field key={key} label={sectionCopyLabels[key] || String(key)} value={draft.sectionCopy[key]} onChange={(value) => updateCopy(key, value)} rows={draft.sectionCopy[key].length > 80 ? 3 : 1} />)}
          <Field label="Kutipan About Me" value={draft.manifestoText} onChange={(value) => updateDraft((current) => ({ ...current, manifestoText: value }))} rows={2} />
          <FriendlyListEditor title="Peran di judul utama" value={draft.sectionCopy.heroRoles} onChange={(value) => updateDraft((current) => ({ ...current, sectionCopy: { ...current.sectionCopy, heroRoles: value as string[] } }))} help="Tulis peran yang ingin ditampilkan di bagian atas halaman." />
          <FriendlyListEditor title="Keahlian utama" value={draft.coreExpertise} onChange={(value) => updateArray("coreExpertise", value)} help="Atur enam bidang keahlian yang ditampilkan pada bagian Expertise." />
          <FriendlyListEditor title="Sorotan profil" value={draft.heroHighlights} onChange={(value) => updateArray("heroHighlights", value)} help="Angka dan keterangan singkat yang tampil di profil." />
          <FriendlyListEditor title="Pilar kepemimpinan" value={draft.leadershipPillars} onChange={(value) => updateArray("leadershipPillars", value)} help="Poin yang menjelaskan fokus kepemimpinan." />

          <div className="editor-divider" />
          <div className="editor-group" id="sec-urutan"><p className="group-label"><span>Urutan bagian halaman</span></p><p className="editor-help">Gunakan panah untuk mengatur posisi. Matikan centang untuk menyembunyikan bagian dari halaman publik.</p><div className="order-list">{draft.sectionOrder.map((id, index) => { const section = siteSections.find((item) => item.id === id); if (!section) return null; const hidden = draft.hiddenSections.includes(id); return <div className="order-item" key={id}><div className="order-item-left"><span className="order-num">{String(index + 1).padStart(2, "0")}</span><span>{section.label}</span></div><label className="check-row" title="Tampilkan bagian"><input type="checkbox" checked={!hidden} onChange={(event) => updateDraft((current) => ({ ...current, hiddenSections: event.target.checked ? current.hiddenSections.filter((item) => item !== id) : [...current.hiddenSections, id] }))} /><span className="check-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg></span><span className="hidden-label">Tampil</span></label><div className="order-btns"><button className="icon-btn" disabled={index === 0} onClick={() => updateDraft((current) => ({ ...current, sectionOrder: move(current.sectionOrder, index, -1) }))} aria-label="Naikkan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polyline points="18 15 12 9 6 15" /></svg></button><button className="icon-btn" disabled={index === draft.sectionOrder.length - 1} onClick={() => updateDraft((current) => ({ ...current, sectionOrder: move(current.sectionOrder, index, 1) }))} aria-label="Turunkan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polyline points="6 9 12 15 18 9" /></svg></button></div></div>; })}</div></div>

          <div className="editor-divider" />
          <div className="editor-group" id="sec-tautan"><p className="group-label"><span>Website &amp; entitas</span></p><FriendlyListEditor title="Peran dan organisasi" value={draft.ventures} onChange={(value) => updateArray("ventures", value)} help="Ubah informasi tiap jabatan dan organisasi. Gunakan panah untuk mengatur urutan." /><FriendlyListEditor title="Peran lainnya" value={draft.otherRoles} onChange={(value) => updateArray("otherRoles", value)} help="Atur jabatan, status, tautan sosial, dan logo organisasi." /><FriendlyListEditor title="Website yang ditampilkan" value={draft.showcaseSites} onChange={(value) => updateArray("showcaseSites", value)} help="Ubah nama website, deskripsi, gambar, dan tautan yang muncul di halaman." /><FriendlyListEditor title="Proyek pilihan" value={draft.selectedProjects} onChange={(value) => updateArray("selectedProjects", value)} help="Kelola proyek terpilih yang tampil sebagai kartu. Susun urutan dengan tombol panah." /><FriendlyListEditor title="Logo mitra" value={draft.collaboratorLogos} onChange={(value) => updateArray("collaboratorLogos", value)} help="Kelola logo organisasi dan nama yang tampil di jaringan kolaborasi." /><FriendlyListEditor title="Tautan portofolio kreatif" value={draft.creativePortfolioLinks} onChange={(value) => updateArray("creativePortfolioLinks", value)} help="Kelola tautan portofolio dan momen Nawwa." /></div>

          <div className="editor-divider" />
          <div className="editor-group" id="sec-berita"><p className="group-label"><span>Rekam jejak &amp; berita</span></p><FriendlyListEditor title="Pengalaman profesional" value={draft.experienceHighlights} onChange={(value) => updateArray("experienceHighlights", value)} help="Riwayat kerja pilihan dari CV Nawwa. Ubah jabatan, periode, atau ringkasannya." /><FriendlyListEditor title="Pendidikan dan penghargaan" value={draft.ledgerRecords} onChange={(value) => updateArray("ledgerRecords", value)} help="Tambah atau ubah pendidikan, penghargaan, tahun, dan keterangannya." /><FriendlyListEditor title="Berita utama" value={draft.mediaHighlights} onChange={(value) => updateArray("mediaHighlights", value)} help="Tiga berita pertama tampil sebagai sorotan. Atur urutannya dengan tombol panah." /><FriendlyListEditor title="Berita lainnya" value={draft.additionalPress} onChange={(value) => updateArray("additionalPress", value)} help="Tautan ini muncul di bawah tiga berita utama." /><FriendlyListEditor title="Keahlian" value={draft.skills} onChange={(value) => updateArray("skills", value)} help="Satu keahlian per baris." /><FriendlyListEditor title="Perangkat & bahasa" value={draft.toolsAndLanguages} onChange={(value) => updateArray("toolsAndLanguages", value)} help="Satu perangkat atau kemampuan bahasa per baris." /></div>

          <div className="editor-divider" />
          <div className="editor-group"><p className="group-label"><span>Perubahan</span></p><p className="editor-help">Draf tersimpan otomatis di browser ini. Terbitkan perubahan jika pratinjau sudah sesuai.</p><button type="button" className="small-action" disabled={!dirty} onClick={() => { if (window.confirm("Batalkan semua perubahan dan kembali ke versi yang sudah terbit?")) resetDraft(); }}>Batalkan perubahan</button></div>
        </div>
      </section>
      <section className="preview-pane" aria-label="Pratinjau situs"><div className="preview-stage"><div className={`browser-window ${previewActive ? "" : "is-paused"}`}><div className="browser-bar"><div className="browser-dots" aria-hidden="true"><span /><span /><span /></div><div className="browser-url"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="9" /><line x1="3" y1="12" x2="21" y2="12" /></svg><span>managerialnawwa.github.io</span></div><div className="browser-spacer" /></div><div className="site-canvas"><iframe id="sitePreview" className="admin-preview-frame" src="/?preview=admin" title="Pratinjau langsung Managerial Nawwa" /></div></div></div></section>
    </main>
    {showConnectDialog && <div className="connect-backdrop" role="presentation"><section className="connect-dialog" role="dialog" aria-modal="true" aria-labelledby="connect-title"><div className="brand-mark connect-mark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 19V5L18 19V5" stroke="#fff" strokeWidth="2.4" /></svg></div><p className="group-label">Managerial Nawwa · Admin</p><h2 id="connect-title">Sambungkan GitHub</h2><p>Masuk sekali dengan akun <strong>managerialnawwa</strong>. Setelah disetujui, perubahan dapat dipublikasikan langsung dari halaman ini.</p><button className="btn-publish connect-button" onClick={startConnect}>Connect GitHub</button><p className="connect-footnote">Izin terbatas untuk memperbarui konten situs ini. Koneksi tersimpan di browser ini.</p></section></div>}
  </div>;
}
