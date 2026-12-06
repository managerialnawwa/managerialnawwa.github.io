import BrandEmblem from "@/components/BrandEmblem";
import { publicAsset } from "@/data/assets";
import { useSiteContent } from "@/components/SiteContentProvider";

export default function HeroSection() {
  const { profile, profilePhoto, ventures, sectionCopy } = useSiteContent();
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <svg className="hero-pattern" viewBox="0 0 1440 840" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="none" stroke="#e4f775" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" opacity=".68">
          <path d="M-100 38C82-38 100 152 199 158c88 5 29-135 135-128 121 8 75 232 215 172 101-44-46-187 69-183 105 4 86 149 200 122 89-22 17-136 113-171 110-39 216 72 151 170-63 96 21 125 110 78 76-39 141-24 177 18 41 48 79 78 156 38"/>
          <path d="M-85 442C13 396 66 290 151 314c102 28-20 167 83 167 117 0 113-176 224-145 103 28 20 147 137 164 104 16 96-148 195-152 99-3 71 162 164 164 94 3 135-143 216-131 91 13 60 129 180 115 103-13 99-118 167-109"/>
          <path d="M-39 674c88-83 156 80 252 18 93-59-32-150 94-170 112-17 95 128 212 128 98 0 70-117 171-129 109-12 88 131 183 148 115 20 94-123 198-130 114-8 139 139 235 86 65-35 98-54 160 8"/>
          <path d="M34 898c-47-151 141-104 168-205 28-106 136-20 139 38 8 139 200 25 229 91 31 73 118 92 167-29 68-170 191-11 269-18 151-13 144-150 226-133 94 19 17 156 170 135"/>
        </g>
      </svg>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-kicker">{sectionCopy.heroKicker}</p>
          <div className="hero-logo-wrap">
            <h1 id="hero-title" className="hero-wordmark">
              <img src={publicAsset("/assets/managerial-nawwa-wordmark.png")} alt="Managerial Nawwa" width={1881} height={836} />
            </h1>
          </div>
          <p className="hero-role">{profile.name}, {sectionCopy.heroRoleSuffix}</p>
          <p className="hero-professional-headline">{profile.headline}</p>
          <div className="hero-role-list" aria-label="Bidang keahlian">
            {sectionCopy.heroRoles.map((role) => <span key={role}>{role}</span>)}
          </div>
          <p className="hero-summary">{profile.tagline}</p>
          <div className="hero-actions">
            <a className="button primary" href="#in-charge">{sectionCopy.heroPrimaryAction} <span aria-hidden="true">↗</span></a>
            <a className="button secondary" href="#kontak">{sectionCopy.heroSecondaryAction} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-stage">
            <div className="portrait-frame"><img src={profilePhoto.startsWith("/") ? publicAsset(profilePhoto) : profilePhoto} alt={`Potret ${profile.name}`} width={1080} height={1350} /></div>
            <div className="portrait-plaque"><span className="plaque-label">MANAGERIAL</span><strong>{profile.name}, {sectionCopy.heroRoleSuffix}</strong></div>
          </div>
        </div>
      </div>
      <div className="hero-venture-band">
        <div className="container hero-venture-strip" aria-label="Entitas yang dipimpin">
          {ventures.map((item) => <a key={item.id} href={`#venture-${item.id}`} className="hero-venture-chip"><BrandEmblem id={item.id} /><div><strong>{item.organization}</strong><span>{item.role}</span></div></a>)}
        </div>
      </div>
    </section>
  );
}
