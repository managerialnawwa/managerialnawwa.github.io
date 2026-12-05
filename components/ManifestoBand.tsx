import { heroHighlights, leadershipPillars, manifestoText } from "@/data/nawwa";

export default function ManifestoBand() {
  const words = manifestoText.split(" ");
  const ribbonItems = [...leadershipPillars, ...leadershipPillars];

  return (
    <section className="impact-band" id="profil" aria-labelledby="profil-title">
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
          <p className="eyebrow">Managerial Philosophy</p>
          <h2 id="profil-title">Bagaimana saya memegang kendali dan menggerakkan organisasi.</h2>
        </div>
        <p className="manifesto-copy manifesto-words">
          {words.map((word, index) => (
            <span key={`${word}-${index}`}>{word}</span>
          ))}
        </p>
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
