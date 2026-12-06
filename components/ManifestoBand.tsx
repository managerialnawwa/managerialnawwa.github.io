import { useSiteContent } from "@/components/SiteContentProvider";

export default function ManifestoBand() {
  const { heroHighlights, leadershipPillars, manifestoText, sectionCopy } = useSiteContent();
  const words = manifestoText.split(" ");
  const ribbonItems = [...leadershipPillars, ...leadershipPillars];

  return (
    <section className="impact-band" id="profil" aria-labelledby="profil-title">
      <div className="container impact-heading"><p className="eyebrow">{sectionCopy.impactEyebrow}</p></div>
      <div className="container impact-grid">
        {heroHighlights.map((item) => (
          <div key={item.value} className="impact-item">
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        ))}
      </div>

      <div className="container manifesto-section">
        <div>
          <p className="eyebrow">{sectionCopy.manifestoEyebrow}</p>
          <h2 id="profil-title">{sectionCopy.manifestoTitle}</h2>
        </div>
        <div className="about-story">
          <p className="manifesto-copy manifesto-words" aria-label={manifestoText}>
            {words.map((word, index) => (
              <span key={`${word}-${index}`}>{word}</span>
            ))}
          </p>
          <p>{sectionCopy.aboutIntro}</p>
          <p>{sectionCopy.aboutBody}</p>
          <p>{sectionCopy.aboutIndustries}</p>
          <a className="about-journey-link" href="#rekam-jejak">{sectionCopy.aboutJourneyLink} <span aria-hidden="true">↓</span></a>
        </div>
      </div>

      <div className="pillar-ribbon" aria-hidden="true">
        <div className="pillar-ribbon-track">
          {ribbonItems.map((pillar, index) => (
            <span key={`${pillar}-${index}`}>{pillar}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
