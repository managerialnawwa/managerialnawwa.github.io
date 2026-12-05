"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

export default function PointerAccent() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);
  const x = useSpring(pointerX, { stiffness: 500, damping: 38, mass: 0.25 });
  const y = useSpring(pointerY, { stiffness: 500, damping: 38, mass: 0.25 });

  useEffect(() => {
    if (reducedMotion) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onMove = (event: PointerEvent) => {
      if (!finePointer.matches || event.pointerType === "touch") return;
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setVisible(true);
    };
    const onLeave = (event: MouseEvent) => {
      if (!event.relatedTarget) setVisible(false);
    };
    const onPointerChange = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseout", onLeave);
    finePointer.addEventListener("change", onPointerChange);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseout", onLeave);
      finePointer.removeEventListener("change", onPointerChange);
    };
  }, [pointerX, pointerY, reducedMotion]);

  return (
    <>
      <motion.div
        className={`pointer-accent${visible ? " is-visible" : ""}`}
        style={{ left: x, top: y }}
        aria-hidden="true"
      >
        <span>✦</span>
      </motion.div>
      <motion.div
        className={`pointer-anchor${visible ? " is-visible" : ""}`}
        style={{ left: pointerX, top: pointerY }}
        aria-hidden="true"
      />
    </>
  );
}
