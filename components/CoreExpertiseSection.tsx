import { useSiteContent } from "@/components/SiteContentProvider";

export default function CoreExpertiseSection() {
  const { coreExpertise, sectionCopy } = useSiteContent();

  return (
    <section className="section expertise-section" id="keahlian" aria-labelledby="expertise-title">
      <div className="container">
        <div className="expertise-heading">
          <div>
            <p className="eyebrow">{sectionCopy.expertiseEyebrow}</p>
            <h2 id="expertise-title">{sectionCopy.expertiseTitle}</h2>
          </div>
          <p>{sectionCopy.expertiseDescription}</p>
        </div>
        <div className="expertise-grid">
          {coreExpertise.map((item) => (
            <article className="expertise-card" key={item.index}>
              <span className="expertise-index">{item.index}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
