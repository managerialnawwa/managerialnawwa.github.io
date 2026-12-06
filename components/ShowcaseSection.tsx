"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSiteContent } from "@/components/SiteContentProvider";
import { publicAsset } from "@/data/assets";

const DESKTOP_VIEWPORT_WIDTH = 1520;
const DESKTOP_VIEWPORT_HEIGHT = 950; // 16:10 ratio

function ScrubFrame({
  children,
  hasLiveIframe,
}: {
  children: ReactNode;
  hasLiveIframe?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasLiveIframe) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const target = ref.current!;

    media.add(
      "(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.fromTo(
          target,
          { y: 44, scale: 0.95 },
          {
            y: 0,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: target,
              start: "top 95%",
              end: "center 58%",
              scrub: 0.25,
            },
          },
        );
      },
      ref,
    );

    return () => media.revert();
  }, [hasLiveIframe]);

  return (
    <div ref={ref} className="showcase-frame">
      {children}
    </div>
  );
}

function DesktopLiveIframe({
  url,
  title,
  address,
}: {
  url: string;
  title: string;
  address: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.38);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / DESKTOP_VIEWPORT_WIDTH);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="browser-visual">
      {!loaded && (
        <div className="iframe-loader" role="status">
          Memuat preview langsung {address}...
        </div>
      )}
      <div
        className="iframe-scaler"
        style={{
          width: `${DESKTOP_VIEWPORT_WIDTH}px`,
          height: `${DESKTOP_VIEWPORT_HEIGHT}px`,
          transform: `scale(${scale})`,
        }}
      >
        <iframe
          src={url}
          title={`Preview langsung ${title}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </div>
  );
}

export default function ShowcaseSection() {
  const { showcaseSites, otherRoles, selectedProjects, collaboratorLogos, creativePortfolioLinks, sectionCopy } = useSiteContent();
  return (
    <section
      className="section showcase-section"
      id="portofolio"
      aria-labelledby="portofolio-title"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{sectionCopy.showcaseEyebrow}</p>
            <h2 id="portofolio-title">{sectionCopy.showcaseTitle}</h2>
          </div>
          <p className="section-subcopy">{sectionCopy.showcaseDescription}</p>
        </div>

        <div className="showcase-rows">
          {showcaseSites.map((site, index) => (
            <article
              key={site.title}
              className={`showcase-row ${index % 2 === 1 ? "is-reversed" : ""}`}
            >
              <ScrubFrame hasLiveIframe={!site.previewImage}>
                <div className="browser-bar">
                  <span className="browser-dots" aria-hidden="true">
                    ● ● ●
                  </span>
                  <span className="browser-address">{site.address}</span>
                  <span className="browser-role">{site.role}</span>
                </div>

                {site.previewImage ? (
                  <a
                    className="browser-visual browser-visual-link"
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka website ${site.title}`}
                  >
                    <img
                      src={site.previewImage}
                      alt={`Tampilan beranda ${site.title}`}
                      loading="lazy"
                    />
                  </a>
                ) : (
                  <DesktopLiveIframe
                    url={site.url}
                    title={site.title}
                    address={site.address}
                  />
                )}
              </ScrubFrame>

              <div className="showcase-story">
                <span className="showcase-index">0{index + 1}</span>
                <p className="venture-role-label">{site.role}</p>
                <h3>{site.title}</h3>
                <p className="showcase-desc">{site.description}</p>
                <p className="showcase-note">{site.note}</p>
                <div className="showcase-links">
                  {site.links.map((link, linkIdx) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkIdx === 0 ? "button primary" : "button secondary"}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <section className="profile-extra" aria-labelledby="other-roles-title">
          <div className="profile-extra-heading">
            <div><p className="eyebrow">Additional leadership roles</p><h3 id="other-roles-title">Beyond my executive roles</h3></div>
            <p>More leadership work, communities and initiatives across Nawwa’s professional ecosystem.</p>
          </div>
          <div className="other-roles-grid">
            {otherRoles.map((item) => <article className="other-role-card" key={item.organization}>
              {item.logo && <div className="other-role-logo"><img src={publicAsset(item.logo)} alt={`Logo ${item.organization}`} loading="lazy" /></div>}
              <div><span className="other-role-status">{item.status}</span><h4>{item.organization}</h4><p>{item.role}</p>
                <div className="other-role-links">
                  {item.website && <a href={item.website} target="_blank" rel="noopener noreferrer">Website ↗</a>}
                  {item.instagram && <a href={item.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}
                  {item.tiktok && <a href={item.tiktok} target="_blank" rel="noopener noreferrer">TikTok ↗</a>}
                </div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="selected-projects" aria-labelledby="selected-projects-title">
          <div className="selected-projects-heading">
            <div><p className="eyebrow">Selected work</p><h3 id="selected-projects-title">Selected Projects &amp; Campaigns</h3></div>
            <div className="showcase-links">{creativePortfolioLinks.map((link) => <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>)}</div>
          </div>
          <div className="selected-projects-list">{selectedProjects.map((project) => <article key={`${project.period}-${project.title}`} className="selected-project-card">
            <span>{project.period}</span><div><h4>{project.title}</h4><p>{project.detail}</p></div>
          </article>)}</div>
        </section>

        <section className="collaboration-wall" aria-labelledby="collaboration-title">
          <div className="collaboration-intro">
            <p className="eyebrow">07 / PROFESSIONAL NETWORK</p><h3 id="collaboration-title">Connected Platforms</h3>
            <p>Discover What We Build.</p>
          </div>
          <div>
            <div className="collaborator-logo-grid" role="region" aria-label="Connected platforms, scroll horizontally" tabIndex={0}>{collaboratorLogos.slice(0, 12).map((item) => <div className={`collaborator-logo-tile${item.name === "Google" ? " collaborator-logo-google" : ""}`} key={item.name}><img src={publicAsset(item.logo)} alt={item.name} loading="lazy" /><span>{item.name}</span></div>)}</div>
            {collaboratorLogos.length > 12 && <details className="network-more"><summary>Explore more organizations in my network</summary><div className="collaborator-logo-grid" role="region" aria-label="More connected platforms, scroll horizontally" tabIndex={0}>{collaboratorLogos.slice(12).map((item) => <div className={`collaborator-logo-tile${item.name === "Google" ? " collaborator-logo-google" : ""}`} key={item.name}><img src={publicAsset(item.logo)} alt={item.name} loading="lazy" /><span>{item.name}</span></div>)}</div></details>}
            <p className="network-disclaimer">Logos identify organizations referenced in my project and collaboration records, including work through teams and affiliated organizations. Their inclusion does not imply direct client status, endorsement or a current formal partnership.</p>
          </div>
        </section>
      </div>
    </section>
  );
}
