"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandEmblem from "@/components/BrandEmblem";
import type { VentureStory } from "@/data/nawwa";
import { useSiteContent } from "@/components/SiteContentProvider";

const categories = [
  "Semua peran",
  "Venture & Media",
  "Governance & Sosial",
  "Operasional & Brand",
  "Productivity Products",
] as const;

export default function VenturesSection() {
  const { ventures, sectionCopy } = useSiteContent();
  const [selected, setSelected] = useState<(typeof categories)[number]>("Semua peran");
  const [activeStory, setActiveStory] = useState<VentureStory | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const visible = ventures.filter(
    (item) => selected === "Semua peran" || item.category === selected,
  );
  const isStackedMode = selected === "Semua peran";

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const timer = setTimeout(() => ScrollTrigger.refresh(), 280);
    if (!isStackedMode || !stackRef.current) {
      return () => clearTimeout(timer);
    }

    const media = gsap.matchMedia();
    media.add(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
      () => {
        const cards = gsap.utils.toArray<HTMLElement>(
          stackRef.current!.querySelectorAll(".venture-card"),
        );
        cards.forEach((card, idx) => {
          const next = cards[idx + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.965,
            ease: "none",
            scrollTrigger: {
              trigger: next,
              start: "top 75%",
              end: "top 22%",
              scrub: 0.35,
            },
          });
        });
      },
      stackRef,
    );

    return () => {
      clearTimeout(timer);
      media.revert();
    };
  }, [isStackedMode, selected]);

  useEffect(() => {
    if (activeStory && !dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, [activeStory]);

  useEffect(() => {
    if (!activeStory) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [activeStory]);

  function closeStory() {
    dialogRef.current?.close();
    setActiveStory(null);
    triggerRef.current?.focus({ preventScroll: true });
  }

  return (
    <section className="section container" id="in-charge" aria-labelledby="in-charge-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{sectionCopy.venturesEyebrow}</p>
          <h2 id="in-charge-title">{sectionCopy.venturesTitle}</h2>
        </div>
        <p className="section-subcopy">
          {sectionCopy.venturesDescription}
        </p>
      </div>

      <div className="filter-toolbar">
        <div className="filter-group" role="group" aria-label="Filter peran kepemimpinan">
          {categories.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(cat)}
              >
                {active && (
                  <motion.span
                    layoutId="ventureFilterPill"
                    className="filter-pill-bg"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                  />
                )}
                <span className="filter-pill-label">{cat}</span>
              </button>
            );
          })}
        </div>
        <p className="filter-count" aria-live="polite">
          Menampilkan {visible.length} dari {ventures.length} role
        </p>
      </div>

      <div
        ref={stackRef}
        className={isStackedMode ? "venture-stack" : "venture-filtered-grid"}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item, idx) => (
            <motion.article
              key={item.id}
              id={`venture-${item.id}`}
              className="venture-card"
              data-accent={item.accent}
              style={
                isStackedMode
                  ? { top: `calc(96px + ${idx * 20}px)` }
                  : undefined
              }
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.99 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              whileTap={reduce ? undefined : { scale: 0.985 }}
              exit={{ opacity: 0, y: -16, transition: { duration: 0.16 } }}
              transition={{ duration: reduce ? 0 : 0.38, delay: reduce ? 0 : Math.min(idx * 0.045, 0.18) }}
            >
              <div className="venture-card-top">
                <div className="venture-brand-row">
                  <BrandEmblem id={item.id} />
                  <div>
                    <div className="venture-meta-inline">
                      <span className="venture-tag">{item.category}</span>
                      <span className="venture-period">{item.period}</span>
                    </div>
                    <p className="venture-role-label">{item.role}</p>
                    <h3>{item.organization}</h3>
                  </div>
                </div>
                <span className="venture-index" aria-hidden="true">
                  {item.index}
                </span>
              </div>

              <div className="venture-card-body">
                <div className="venture-narrative">
                  <p className="venture-headline">{item.headline}</p>
                  <p className="venture-summary">{item.summary}</p>
                  <div className="venture-impact">
                    <strong>Dampak Utama:</strong> {item.impact}
                  </div>
                </div>

                <div className="venture-responsibilities">
                  <p className="responsibility-label">Ruang Lingkup Kendali:</p>
                  <ul className="in-charge-list">
                    {item.inCharge.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="venture-actions">
                <button
                  type="button"
                  className="button primary"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setActiveStory(item);
                  }}
                >
                  Baca Kisah Kepemimpinan
                </button>
                {item.website && (
                  <a
                    className="button secondary"
                    href={item.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.websiteLabel ?? "Buka Website ↗"}
                  </a>
                )}
                {item.profileUrl && (
                  <a
                    className="text-link"
                    href={item.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.profileLabel ?? "Lihat Profil ↗"}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      <dialog
        ref={dialogRef}
        className="story-dialog"
        aria-labelledby="story-dialog-title"
        onClose={() => setActiveStory(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) closeStory();
        }}
      >
        {activeStory && (
          <div className="story-dialog-inner">
            <div className="story-dialog-head">
              <div className="venture-brand-row">
                <BrandEmblem id={activeStory.id} />
                <div>
                  <p className="venture-role-label">{activeStory.role}</p>
                  <h3 id="story-dialog-title">{activeStory.organization}</h3>
                </div>
              </div>
              <button
                type="button"
                className="dialog-close"
                onClick={closeStory}
                aria-label="Tutup kisah kepemimpinan"
              >
                Tutup ✕
              </button>
            </div>

            <div className="story-dialog-body">
              <div className="story-block">
                <h4>Konteks &amp; Tantangan</h4>
                <p>{activeStory.storyChallenge}</p>
              </div>
              <div className="story-block">
                <h4>Bagaimana Saya Memegang Kendali (In Charge)</h4>
                <p>{activeStory.storyExecution}</p>
                <ul className="in-charge-list" style={{ marginTop: "12px" }}>
                  {activeStory.inCharge.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="venture-impact">
                <strong>Hasil &amp; Dampak:</strong> {activeStory.impact}
              </div>
            </div>

            <div className="story-dialog-foot">
              {activeStory.website && (
                <a
                  className="button primary"
                  href={activeStory.website}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {activeStory.websiteLabel ?? "Buka Website ↗"}
                </a>
              )}
              {activeStory.profileUrl && (
                <a
                  className="button secondary"
                  href={activeStory.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {activeStory.profileLabel ?? "Lihat Profil ↗"}
                </a>
              )}
              <button type="button" className="button secondary" onClick={closeStory}>
                Selesai Membaca
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
