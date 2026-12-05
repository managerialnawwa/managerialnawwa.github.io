import type { VentureId } from "@/data/nawwa";

const logoMap: Record<VentureId, { src: string; alt: string }> = {
  nexthour: {
    src: "/assets/logo-nexthour.png?v=2",
    alt: "Logo nexthour.co",
  },
  yri: {
    src: "/assets/logo-yri.png?v=2",
    alt: "Logo Youth Ranger Indonesia",
  },
  mutawwifmu: {
    src: "/assets/logo-mutawwifmu.png?v=2",
    alt: "Logo PT Mutawwifmu Karya Bangsa",
  },
  youtz: {
    src: "/assets/logo-youtz.png?v=2",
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
