"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import type { CSSProperties } from "react";

const contours = [
  { kind: "halo", color: "lime", left: "-7%", top: "7%", size: 320, speed: 1.0, phase: 0 },
  { kind: "pill", color: "magenta", left: "83%", top: "10%", size: 190, speed: 1.35, phase: 1.1 },
  { kind: "arch", color: "forest", left: "80%", top: "46%", size: 240, speed: 1.15, phase: 2.2 },
  { kind: "disc", color: "lime", left: "-5%", top: "58%", size: 220, speed: 1.45, phase: 3.1 },
  { kind: "halo", color: "magenta", left: "86%", top: "80%", size: 230, speed: 1.25, phase: 4.3 },
  { kind: "pill", color: "forest", left: "10%", top: "89%", size: 160, speed: 1.5, phase: 5.2 },
] as const;

type Contour = (typeof contours)[number];

function ContourShape({
  contour,
  scroll,
  reduced,
}: {
  contour: Contour;
  scroll: MotionValue<number>;
  reduced: boolean;
}) {
  const y = useTransform(scroll, (v) => Math.sin(v / (440 / contour.speed) + contour.phase) * 80);
  const x = useTransform(scroll, (v) => Math.cos(v / 600 + contour.phase) * 34);
  const rotate = useTransform(scroll, (v) => v * 0.04 * contour.speed + contour.phase * 20);

  const style = {
    left: contour.left,
    top: contour.top,
    "--contour-size": `${contour.size}px`,
  } as CSSProperties;

  return (
    <motion.div
      className={`contour-item contour-${contour.color}`}
      style={{
        ...style,
        x: reduced ? 0 : x,
        y: reduced ? 0 : y,
        rotate: reduced ? 0 : rotate,
      }}
    >
      <svg viewBox="0 0 120 120" fill="none" focusable="false">
        {contour.kind === "halo" && (
          <>
            <circle cx="60" cy="60" r="50" fill="currentColor" opacity="0.12" />
            <circle cx="60" cy="60" r="50" stroke="currentColor" strokeWidth="2" opacity="0.3" />
            <circle
              cx="60"
              cy="60"
              r="33"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="8 6"
              opacity="0.28"
            />
          </>
        )}
        {contour.kind === "pill" && (
          <>
            <rect x="12" y="30" width="96" height="60" rx="30" fill="currentColor" opacity="0.08" />
            <rect
              x="12"
              y="30"
              width="96"
              height="60"
              rx="30"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.28"
            />
          </>
        )}
        {contour.kind === "arch" && (
          <path
            d="M20 98V58a40 40 0 0 1 80 0v40"
            stroke="currentColor"
            strokeWidth="2.2"
            opacity="0.18"
          />
        )}
        {contour.kind === "disc" && (
          <circle cx="60" cy="60" r="46" fill="currentColor" opacity="0.16" />
        )}
      </svg>
    </motion.div>
  );
}

export default function AmbientContours() {
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="ambient-contours" aria-hidden="true" />;
  }

  return (
    <div className="ambient-contours" aria-hidden="true">
      {contours.map((contour) => (
        <ContourShape
          key={`${contour.kind}-${contour.phase}`}
          contour={contour}
          scroll={scrollY}
          reduced={Boolean(reduced)}
        />
      ))}
    </div>
  );
}
