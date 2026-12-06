"use client";

import type { ReactNode } from "react";
import AnimationShell from "@/components/AnimationShell";
import CoreExpertiseSection from "@/components/CoreExpertiseSection";
import HeroSection from "@/components/HeroSection";
import ManifestoBand from "@/components/ManifestoBand";
import Navigation from "@/components/Navigation";
import ShowcaseSection from "@/components/ShowcaseSection";
import TrackRecordContact from "@/components/TrackRecordContact";
import VenturesSection from "@/components/VenturesSection";
import { useSiteContent } from "@/components/SiteContentProvider";

export default function HomePage() {
  const { sectionOrder, hiddenSections } = useSiteContent();
  const sections: Record<string, ReactNode> = {
    hero: <HeroSection />,
    profil: <ManifestoBand />,
    "in-charge": <VenturesSection />,
    keahlian: <CoreExpertiseSection />,
    portofolio: <ShowcaseSection />,
    "rekam-jejak": <TrackRecordContact showContact={false} />,
    kontak: <TrackRecordContact showRecords={false} />,
  };
  return (
    <>
      <Navigation />
      <AnimationShell>
        <main id="main">
          <div className="reading-progress" aria-hidden="true"><span /></div>
          {sectionOrder.filter((section) => !hiddenSections.includes(section)).map((section) => (
            <div key={section}>{sections[section]}</div>
          ))}
        </main>
      </AnimationShell>
    </>
  );
}
