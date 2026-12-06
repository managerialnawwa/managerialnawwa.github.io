"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { publicAsset } from "@/data/assets";
import { useSiteContent } from "@/components/SiteContentProvider";

const navLinks = [
  { id: "profil", label: "Profil" },
  { id: "in-charge", label: "In Charge" },
  { id: "keahlian", label: "Expertise" },
  { id: "portofolio", label: "Website" },
  { id: "rekam-jejak", label: "Rekam Jejak" },
  { id: "kontak", label: "Kontak" },
] as const;

export default function Navigation() {
  const { sectionOrder, hiddenSections } = useSiteContent();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("profil");
  const reduce = useReducedMotion();
  const visibleNavLinks = useMemo(() => navLinks
    .filter((item) => !hiddenSections.includes(item.id))
    .sort((a, b) => sectionOrder.indexOf(a.id) - sectionOrder.indexOf(b.id)), [hiddenSections, sectionOrder]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          setActive(visible[visible.length - 1].target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );

    visibleNavLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visibleNavLinks]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Nawwariyah Dhiya, kembali ke atas">
          <img src={publicAsset("/assets/managerial-nawwa-wordmark.png")} alt="" width={1881} height={836} />
        </a>
        <nav className="desktop-nav" aria-label="Navigasi utama">
          {visibleNavLinks.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Tutup ✕" : "Menu +"}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-drawer"
            aria-label="Navigasi mobile"
            initial={reduce ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
          >
            {visibleNavLinks.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
