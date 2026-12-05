import AnimationShell from "@/components/AnimationShell";
import HeroSection from "@/components/HeroSection";
import ManifestoBand from "@/components/ManifestoBand";
import Navigation from "@/components/Navigation";
import ShowcaseSection from "@/components/ShowcaseSection";
import TrackRecordContact from "@/components/TrackRecordContact";
import VenturesSection from "@/components/VenturesSection";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <AnimationShell>
        <main id="main">
          <div className="reading-progress" aria-hidden="true">
            <span />
          </div>
          <HeroSection />
          <ManifestoBand />
          <VenturesSection />
          <ShowcaseSection />
          <TrackRecordContact />
        </main>
      </AnimationShell>
    </>
  );
}
