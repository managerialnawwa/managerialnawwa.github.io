"use client";

import { useState, type FormEvent } from "react";
import BrandStickers from "@/components/BrandStickers";
import { publicAsset } from "@/data/assets";
import { useSiteContent } from "@/components/SiteContentProvider";

export default function TrackRecordContact({ showRecords = true, showContact = true }: { showRecords?: boolean; showContact?: boolean }) {
  const { additionalPress, experienceHighlights, ledgerRecords, mediaHighlights, profile, sectionCopy, skills, toolsAndLanguages } = useSiteContent();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderOrg, setSenderOrg] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<"idle" | "error" | "sent">("idle");

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormState("error");
      return;
    }
    setFormState("sent");
    const subject = encodeURIComponent(
      `Kolaborasi Eksekutif / Managerial: ${senderName.trim()}${
        senderOrg.trim() ? ` (${senderOrg.trim()})` : ""
      }`,
    );
    const body = encodeURIComponent(
      `Halo Nawwa,\n\nSaya ${senderName.trim()}${
        senderOrg.trim() ? ` dari ${senderOrg.trim()}` : ""
      }.\n\n${message.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      {showRecords && <section
        className="section container"
        id="rekam-jejak"
        aria-labelledby="rekam-jejak-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">{sectionCopy.recordsEyebrow}</p>
            <h2 id="rekam-jejak-title">{sectionCopy.recordsTitle}</h2>
          </div>
        </div>

        <div className="academic-layout">
          <div className="academic-feature-column">
          <article className="academic-feature">
            <div className="academic-photo">
              <img
                src={publicAsset("/assets/nawwa-unj.jpeg")}
                alt="Dhiya Nawwariyah menerima penghargaan Wisudawati Terbaik FISH UNJ 2025"
                width={1066}
                height={947}
                loading="lazy"
              />
            </div>
            <div className="academic-feature-copy">
              <span className="record-tag">Universitas Negeri Jakarta · 2025</span>
              <h3>{sectionCopy.academicFeatureTitle}</h3>
              <p>{sectionCopy.academicFeatureDescription}</p>
            </div>
          </article>

          <aside className="academic-note" aria-labelledby="academic-note-title">
            <BrandStickers kind="strawberry" className="academic-note-berry" />
            <BrandStickers kind="sparkle" className="academic-note-sparkle" />
            <div>
              <p className="academic-note-eyebrow">{sectionCopy.academicNoteEyebrow}</p>
              <h3 id="academic-note-title">{sectionCopy.academicNoteTitle}</h3>
              <p className="academic-note-copy">{sectionCopy.academicNoteDescription}</p>
            </div>
            <div className="academic-note-bottom">
              <div className="academic-note-tags" aria-label="Bidang pengalaman">
                <span>Komunikasi</span><span>Branding</span><span>Kepemimpinan</span>
              </div>
              <a href="#in-charge" className="academic-note-link">Lihat peran manajerial <span aria-hidden="true">↗</span></a>
            </div>
          </aside>
          </div>

          <div className="academic-ledger">
            {ledgerRecords.map((item) => (
              <article key={item.title} className="ledger-item">
                <div className="ledger-meta">
                  <span className="ledger-year">{item.year}</span>
                  <span className="record-tag">{item.category}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <section className="experience-profile" aria-labelledby="experience-profile-title">
          <div className="experience-profile-heading"><p className="eyebrow">Pengalaman &amp; keahlian</p><h3 id="experience-profile-title">Strategi kreatif, kepemimpinan, dan sistem kerja.</h3><p>Pengalaman lintas industri dalam mengembangkan brand, memimpin tim, serta merancang strategi komunikasi dan konten.</p></div>
          <div className="experience-timeline">{experienceHighlights.map((item) => <article className="experience-card" key={`${item.organization}-${item.period}`}>
            <div className="experience-card-meta"><span>{item.period}</span><strong>{item.organization}</strong></div>
            <div><h4>{item.role}</h4><p>{item.detail}</p></div>
          </article>)}</div>
          <div className="skills-panel"><div><h4>Keahlian pilihan</h4><div className="skill-chips">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div><div><h4>Perangkat &amp; bahasa</h4><div className="skill-chips is-muted">{toolsAndLanguages.map((item) => <span key={item}>{item}</span>)}</div></div></div>
        </section>

        <section className="media-highlights" aria-labelledby="media-highlights-title">
          <div className="media-highlights-header">
            <div>
              <p className="eyebrow">{sectionCopy.mediaEyebrow}</p>
              <h3 id="media-highlights-title">{sectionCopy.mediaTitle}</h3>
            </div>
            <p>{sectionCopy.mediaDescription}</p>
          </div>
          <div className="media-highlights-grid">
            {mediaHighlights.map((item, index) => (
              <a key={item.url} className="media-highlight-card" href={item.url} target="_blank" rel="noopener noreferrer">
                <img className="media-highlight-image" src={item.image} alt={item.imageAlt} loading="lazy" />
                <div className="media-highlight-content">
                  <div className="media-highlight-top"><span>0{index + 1}</span><span>{item.outlet}</span></div>
                  <time>{item.date}</time>
                  <h4>{item.title}</h4>
                  <p>{item.summary}</p>
                  <span className="media-highlight-link">Baca liputan <span aria-hidden="true">↗</span></span>
                </div>
              </a>
            ))}
          </div>
          <div className="additional-press" aria-label="Liputan lainnya">
            <h4>Liputan lainnya</h4>
            {additionalPress.map((item) => (
              <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer">
                <span>{item.outlet}</span>{item.title}<span aria-hidden="true"> ↗</span>
              </a>
            ))}
          </div>
        </section>
      </section>}

      {showContact && <><section className="section container" id="kontak" aria-labelledby="kontak-title">
        <div className="contact-studio">
          <div className="contact-info">
            <p className="eyebrow">{sectionCopy.contactEyebrow}</p>
            <h2 id="kontak-title">{sectionCopy.contactTitle}</h2>
            <p className="contact-lead">{sectionCopy.contactDescription}</p>

            <div className="contact-list">
              <div className="contact-item contact-email-item">
                <div>
                  <strong>Email Manajerial</strong>
                  <div>{profile.email}</div>
                </div>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={handleCopyEmail}
                >
                  {copied ? "Tersalin" : "Salin Email"}
                </button>
              </div>

              <a
                className="contact-item"
                href={profile.phoneHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>WhatsApp / Telepon</strong>
                  <div>{profile.phone}</div>
                </div>
                <span className="contact-action-label">Hubungi ↗</span>
              </a>

              <a
                className="contact-item"
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div>
                  <strong>Instagram</strong>
                  <div>{profile.instagramHandle}</div>
                </div>
                <span className="contact-action-label">Buka Profil ↗</span>
              </a>
              {profile.linkedin && <a className="contact-item" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <div><strong>LinkedIn</strong><div>{profile.linkedin.replace("https://www.linkedin.com/", "")}</div></div>
                <span className="contact-action-label">Buka Profil ↗</span>
              </a>}
              <a className="contact-item" href={profile.tiktok} target="_blank" rel="noopener noreferrer">
                <div><strong>TikTok</strong><div>{profile.tiktokHandle}</div></div>
                <span className="contact-action-label">Buka Profil ↗</span>
              </a>
              <a className="contact-item" href={profile.threads} target="_blank" rel="noopener noreferrer">
                <div><strong>Threads</strong><div>{profile.threadsHandle}</div></div>
                <span className="contact-action-label">Buka Profil ↗</span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h3>Kirim Pesan Singkat</h3>
            <div className="field-group">
              <label htmlFor="sender-name">Nama Anda</label>
              <input
                id="sender-name"
                type="text"
                placeholder="Nama lengkap"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  if (formState === "error") setFormState("idle");
                }}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="sender-org">Organisasi / Perusahaan (Opsional)</label>
              <input
                id="sender-org"
                type="text"
                placeholder="Nama instansi atau brand"
                value={senderOrg}
                onChange={(e) => setSenderOrg(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="sender-message">Keperluan Diskusi</label>
              <textarea
                id="sender-message"
                rows={4}
                placeholder="Tuliskan agenda kolaborasi atau pesan Anda..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (formState === "error") setFormState("idle");
                }}
                required
              />
            </div>

            {formState === "error" && (
              <p className="form-feedback is-error" role="alert">
                Mohon isi nama dan keperluan diskusi sebelum mengirim pesan.
              </p>
            )}
            {formState === "sent" && (
              <p className="form-feedback is-success" role="status">
                Aplikasi email Anda sedang dibuka dengan draf pesan untuk {profile.email}.
              </p>
            )}

            <button type="submit" className="button lime-cta">
              Siapkan Email Kolaborasi
            </button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © 2026 {profile.name} ({profile.brandHandle})
          </p>
          <a className="text-link" href="#top">
            Kembali ke atas
          </a>
        </div>
      </footer></>}
    </>
  );
}
