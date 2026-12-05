"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultSiteContent, normalizeSiteContent, type SiteContent } from "@/data/siteContent";

const SiteContentContext = createContext<SiteContent>(defaultSiteContent);
const remoteContentUrl = "https://raw.githubusercontent.com/managerialnawwa/managerialnawwa.github.io/main/data/site-content.json";

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultSiteContent);
  const { appearance } = content;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") === "admin") {
      try {
        const draft = sessionStorage.getItem("managerial-nawwa-admin-preview");
        if (draft) setContent(normalizeSiteContent(JSON.parse(draft)));
      } catch { /* The published version remains a safe preview fallback. */ }
    }

    const receiveDraft = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== "managerial-nawwa:preview") return;
      setContent(normalizeSiteContent(event.data.content));
    };
    window.addEventListener("message", receiveDraft);
    const query = `?v=${Date.now()}`;
    fetch(`${remoteContentUrl}${query}`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((remote) => { if (remote) setContent(normalizeSiteContent(remote)); })
      .catch(() => undefined);
    return () => window.removeEventListener("message", receiveDraft);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--paper", appearance.paper);
    root.style.setProperty("--ink", appearance.ink);
    root.style.setProperty("--muted", appearance.muted);
    root.style.setProperty("--line", appearance.line);
    root.style.setProperty("--accent", appearance.accent);
    root.style.setProperty("--lime", appearance.lime);
  }, [appearance]);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
