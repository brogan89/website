"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

// A soft violet/cyan light that trails the pointer across the whole page.
export function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });

  useEffect(() => {
    if (reduce) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [reduce, x, y]);

  // Always render (it sits off-screen until the pointer moves) so server and client HTML
  // match for reduced-motion users; returning null here caused a hydration error.
  // A 1040px disc centred on the pointer via transform, so moving it never repaints the page.
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden">
      <motion.div
        className="absolute top-[-520px] left-[-520px] size-[1040px] will-change-transform"
        style={{
          x: sx,
          y: sy,
          background: "radial-gradient(520px circle at center, rgb(139 107 255 / 0.13), rgb(34 224 214 / 0.05) 40%, transparent 70%)",
        }}
      />
    </div>
  );
}
