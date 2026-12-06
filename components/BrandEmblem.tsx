import type { VentureId } from "@/data/nawwa";
import { publicAsset } from "@/data/assets";

const logoMap: Record<VentureId, { src: string; alt: string }> = {
  nexthour: {
    src: `${publicAsset("/assets/logo-nexthour.png")}?v=2`,
    alt: "Logo nexthour.co",
  },
  yri: {
    src: `${publicAsset("/assets/logo-yri.png")}?v=2`,
    alt: "Logo Youth Ranger Indonesia",
  },
  mutawwifmu: {
    src: `${publicAsset("/assets/logo-mutawwifmu.png")}?v=2`,
    alt: "Logo PT Mutawwifmu Karya Bangsa",
  },
  iyps: { src: publicAsset("/assets/logo-iyps-user.png"), alt: "Logo International Youth Potential Summit" },
  pryvo: { src: publicAsset("/assets/logo-pryvo.png"), alt: "Logo Pryvo" },
  youtz: {
    src: `${publicAsset("/assets/logo-youtz.png")}?v=2`,
    alt: "Logo Youtz Media Corp",
  },
};

export default function BrandEmblem({ id }: { id: VentureId }) {
  const item = logoMap[id];
  return (
    <span className="brand-emblem">
      <img src={item.src} alt={item.alt} width={46} height={46} />
    </span>
  );
}
