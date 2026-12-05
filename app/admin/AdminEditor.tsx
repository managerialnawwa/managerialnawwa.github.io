"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/components/SiteContentProvider";
import { cloneSiteContent, normalizeSiteContent, siteSections, type SiteContent } from "@/data/siteContent";
import "./juice.css";

type EditorTab = "konten" | "urutan" | "tautan" | "berita" | "tampilan";
const tabMeta: { id: EditorTab; target: string; label: string; icon: string }[] = [
  { id: "konten", target: "sec-konten", label: "Konten", icon: "M3 10.5 12 3l9 7.5M5 9.5V20h14V9.5" },
  { id: "urutan", target: "sec-urutan", label: "Urutan", icon: "M3 4h18v16H3zM9 4v16" },
  { id: "tautan", target: "sec-tautan", label: "Website", icon: "M10 13a5 5 0 0 0 7.1 0l3-3A5 5 0 0 0 13 2.9l-1.7 1.7M14 11a5 5 0 0 0-7.1 0l-3 3A5 5 0 0 0 11 21.1l1.7-1.7" },
  { id: "berita", target: "sec-berita", label: "Berita", icon: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h6" },
  { id: "tampilan", target: "sec-tampilan", label: "Tampilan", icon: "M12 3v18M3 12h18" },
];
const adminApi = "https://managerialnawwa-admin-api.vercel.app/api/github";
type GithubConnection = { accessToken: string; refreshToken: string; expiresAt: number; refreshExpiresAt: number; login: string };

function Field({ label, value, onChange, rows = 1, hint }: { label: string; value: string; onChange: (value: string) => void; rows?: number; hint?: string }) {
  return <div className="field-box"><label>{label}</label>{rows > 1 ? <textarea rows={rows} value={value} onChange={(event) => onChange(event.target.value)} /> : <input type="text" value={value} onChange={(event) => onChange(event.target.value)} />}{hint && <div className="field-hint">{hint}</div>}</div>;
}

function JsonEditor({ title, value, onChange, help }: { title: string; value: unknown; onChange: (next: unknown) => void; help: string }) {
  const serialized = useMemo(() => JSON.stringify(value, null, 2), [value]);
  const [text, setText] = useState(serialized);
  const [error, setError] = useState("");
  useEffect(() => { setText(serialized); setError(""); }, [serialized]);
  return <details className="editor-group json-editor"><summary className="group-label"><span>{title}</span></summary><p className="editor-help">{help}</p><div className="field-box"><label>{title} · JSON</label><textarea rows={12} spellCheck={false} value={text} onChange={(event) => { const next = event.target.value; setText(next); try { const parsed = JSON.parse(next); onChange(parsed); setError(""); } catch { setError("Periksa format JSON; perubahan diterapkan setelah format valid."); } }} /></div>{error && <div className="admin-notice is-error" role="status">{error}</div>}</details>;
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

  function updateArray<K extends "heroHighlights" | "leadershipPillars" | "ventures" | "showcaseSites" | "ledgerRecords" | "mediaHighlights" | "additionalPress">(key: K, value: unknown) {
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
      <div className="topbar-actions"><div className="status-pill"><span className={`status-dot ${dirty ? "" : "is-saved"}`} /><span>{connection ? `@${connection.login}` : dirty ? "Draf tersimpan" : "Belum terhubung"}</span></div><button type="button" className="preview-toggle" aria-pressed={previewActive} onClick={() => setPreviewActive((value) => !value)}><span className="switch-track"><span className="switch-knob" /></span><span>Pratinjau</span></button><button type="button" className="btn-publish" onClick={publish} disabled={publishing}>{publishing ? "Mengunggah…" : "Publish"}</button></div>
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
          <Field label="Foto profil · URL atau path /assets/..." value={draft.profilePhoto} onChange={(value) => updateDraft((current) => ({ ...current, profilePhoto: value }))} />
          <Field label="Email" value={draft.profile.email} onChange={(value) => updateProfile("email", value)} />
          <Field label="Nomor telepon" value={draft.profile.phone} onChange={(value) => updateProfile("phone", value)} />
          <Field label="Tautan WhatsApp" value={draft.profile.phoneHref} onChange={(value) => updateProfile("phoneHref", value)} />
          <Field label="Instagram" value={draft.profile.instagram} onChange={(value) => updateProfile("instagram", value)} />
          <Field label="Handle Instagram" value={draft.profile.instagramHandle} onChange={(value) => updateProfile("instagramHandle", value)} />
          <Field label="Judul kredensial akademik" value={draft.profile.credentialTitle} onChange={(value) => updateProfile("credentialTitle", value)} />
          <Field label="Detail kredensial akademik" value={draft.profile.credentialDetail} onChange={(value) => updateProfile("credentialDetail", value)} />
          <div className="editor-divider" />
          <p className="group-label"><span>Judul &amp; deskripsi bagian</span></p>
          {(Object.keys(draft.sectionCopy).filter((key) => key !== "heroRoles") as Exclude<keyof SiteContent["sectionCopy"], "heroRoles">[]).map((key) => <Field key={key} label={String(key)} value={draft.sectionCopy[key]} onChange={(value) => updateCopy(key, value)} rows={draft.sectionCopy[key].length > 80 ? 3 : 1} />)}
          <Field label="Pernyataan profil" value={draft.manifestoText} onChange={(value) => updateDraft((current) => ({ ...current, manifestoText: value }))} rows={4} />
          <JsonEditor title="Peran pada headline" value={draft.sectionCopy.heroRoles} onChange={(value) => updateDraft((current) => ({ ...current, sectionCopy: { ...current.sectionCopy, heroRoles: value as string[] } }))} help="Daftar peran yang tampil pada area utama beranda." />
          <JsonEditor title="Sorotan angka di profil" value={draft.heroHighlights} onChange={(value) => updateArray("heroHighlights", value)} help="Daftar sorotan profil. Atur value dan label; urutan item mengikuti urutan JSON." />
          <JsonEditor title="Pilar kepemimpinan" value={draft.leadershipPillars} onChange={(value) => updateArray("leadershipPillars", value)} help="Daftar teks yang berjalan pada pita pilar." />

          <div className="editor-divider" />
          <div className="editor-group" id="sec-urutan"><p className="group-label"><span>Urutan bagian halaman</span></p><p className="editor-help">Gunakan panah untuk mengatur posisi. Matikan centang untuk menyembunyikan bagian dari halaman publik.</p><div className="order-list">{draft.sectionOrder.map((id, index) => { const section = siteSections.find((item) => item.id === id); if (!section) return null; const hidden = draft.hiddenSections.includes(id); return <div className="order-item" key={id}><div className="order-item-left"><span className="order-num">{String(index + 1).padStart(2, "0")}</span><span>{section.label}</span></div><label className="check-row" title="Tampilkan bagian"><input type="checkbox" checked={!hidden} onChange={(event) => updateDraft((current) => ({ ...current, hiddenSections: event.target.checked ? current.hiddenSections.filter((item) => item !== id) : [...current.hiddenSections, id] }))} /><span className="check-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg></span><span className="hidden-label">Tampil</span></label><div className="order-btns"><button className="icon-btn" disabled={index === 0} onClick={() => updateDraft((current) => ({ ...current, sectionOrder: move(current.sectionOrder, index, -1) }))} aria-label="Naikkan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polyline points="18 15 12 9 6 15" /></svg></button><button className="icon-btn" disabled={index === draft.sectionOrder.length - 1} onClick={() => updateDraft((current) => ({ ...current, sectionOrder: move(current.sectionOrder, index, 1) }))} aria-label="Turunkan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><polyline points="6 9 12 15 18 9" /></svg></button></div></div>; })}</div></div>

          <div className="editor-divider" />
          <div className="editor-group" id="sec-tautan"><p className="group-label"><span>Website &amp; entitas</span></p><JsonEditor title="Peran dan entitas" value={draft.ventures} onChange={(value) => updateArray("ventures", value)} help="Edit judul, peran, deskripsi, tautan, tanggung jawab, dan urutan entitas. Setiap objek adalah satu kartu peran." /><JsonEditor title="Daftar website" value={draft.showcaseSites} onChange={(value) => updateArray("showcaseSites", value)} help="Edit nama, alamat, URL, deskripsi, gambar preview, dan tautan. Setiap objek tampil sebagai satu website." /></div>

          <div className="editor-divider" />
          <div className="editor-group" id="sec-berita"><p className="group-label"><span>Rekam jejak &amp; berita</span></p><JsonEditor title="Pendidikan dan penghargaan" value={draft.ledgerRecords} onChange={(value) => updateArray("ledgerRecords", value)} help="Edit daftar rekam jejak, tahun, kategori, dan keterangan." /><JsonEditor title="Berita yang disorot" value={draft.mediaHighlights} onChange={(value) => updateArray("mediaHighlights", value)} help="Edit berita yang tampil pada kartu Sorotan Media, termasuk judul, media, tanggal, gambar, ringkasan, dan URL. Urutan mengikuti daftar ini." /><JsonEditor title="Tautan liputan lainnya" value={draft.additionalPress} onChange={(value) => updateArray("additionalPress", value)} help="Edit tautan tambahan yang muncul di bawah tiga kartu sorotan." /></div>

          <div className="editor-divider" />
          <div className="editor-group" id="sec-tampilan"><p className="group-label"><span>Warna situs</span></p>{(Object.keys(draft.appearance) as (keyof SiteContent["appearance"])[]).map((key) => <div className="field-box" key={key}><label>{key}</label><input type="color" value={draft.appearance[key]} onChange={(event) => updateDraft((current) => ({ ...current, appearance: { ...current.appearance, [key]: event.target.value } }))} /></div>)}</div>
          <div className="editor-divider" />
          <div className="editor-group"><p className="group-label"><span>File data</span></p><div className="json-row-actions"><button className="small-action" onClick={() => { const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" }); const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = "site-content.json"; link.click(); URL.revokeObjectURL(link.href); }}>Unduh JSON</button><button className="small-action" onClick={resetDraft}>Buang draf</button></div><label className="small-action" style={{ display: "inline-block", cursor: "pointer" }}>Impor JSON<input type="file" accept="application/json,.json" hidden onChange={async (event) => { const input = event.currentTarget; const file = input.files?.[0]; if (!file) return; try { const parsed = JSON.parse(await file.text()); updateDraft(() => normalizeSiteContent(parsed)); } catch { setMessage("File JSON tidak valid."); setNoticeType("error"); } input.value = ""; }} /></label></div>
        </div>
      </section>
      <section className="preview-pane" aria-label="Pratinjau situs"><div className="preview-stage"><div className={`browser-window ${previewActive ? "" : "is-paused"}`}><div className="browser-bar"><div className="browser-dots" aria-hidden="true"><span /><span /><span /></div><div className="browser-url"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><circle cx="12" cy="12" r="9" /><line x1="3" y1="12" x2="21" y2="12" /></svg><span>managerialnawwa.github.io</span></div><div className="browser-spacer" /></div><div className="site-canvas"><iframe id="sitePreview" className="admin-preview-frame" src="/?preview=admin" title="Pratinjau langsung Managerial Nawwa" /></div></div></div></section>
    </main>
    {showConnectDialog && <div className="connect-backdrop" role="presentation"><section className="connect-dialog" role="dialog" aria-modal="true" aria-labelledby="connect-title"><div className="brand-mark connect-mark"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 19V5L18 19V5" stroke="#fff" strokeWidth="2.4" /></svg></div><p className="group-label">Managerial Nawwa · Admin</p><h2 id="connect-title">Sambungkan GitHub</h2><p>Masuk sekali dengan akun <strong>managerialnawwa</strong>. Setelah disetujui, perubahan dapat dipublikasikan langsung dari halaman ini.</p><button className="btn-publish connect-button" onClick={startConnect}>Connect GitHub</button><p className="connect-footnote">Izin terbatas untuk memperbarui konten situs ini. Koneksi tersimpan di browser ini.</p></section></div>}
  </div>;
}
