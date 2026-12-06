"use client";

import { motion } from "motion/react";
import type { ArtProps } from "../ProjectPanel";
import { useReducedMotion } from "@/lib/useReducedMotion";

// Fixed waveform heights (0–1) so server and client markup match: a SoundCloud-style mirrored waveform.
const WAVE = Array.from({ length: 64 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11 + 1)));

// Old SoundCloud catalogue: the name dusted in orange over a waveform whose playhead sweeps when the panel is active.
export function SoundCloudArt({ active, inView }: ArtProps) {
  const reduce = useReducedMotion();
  const playing = active && inView && !reduce;
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[21px] bg-gradient-to-br from-[#2a1206] via-void to-[#1a0f05]">
      <div className="art-scanlines opacity-40" />

      <div className="absolute top-[14%] left-[8%] z-[5]">
        <p className="font-mono text-xs text-[#ff7a33]">{"soundcloud.com/collectingdust"}</p>
        <motion.p
          className="mt-2 font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.9] font-black text-white uppercase drop-shadow-[0_6px_24px_rgb(0_0_0/0.75)]"
          animate={{ opacity: active ? 1 : 0.85, letterSpacing: active ? "0.02em" : "0em" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Collecting
          <br />
          <span className="text-[#ff5500]">Dust</span>
        </motion.p>
      </div>

      <div className="absolute inset-x-[6%] bottom-[12%] z-[5] flex h-[34%] items-center gap-[0.5%]" aria-hidden="true">
        {WAVE.map((h, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-full"
            style={{ height: `${h * 100}%` }}
            initial={false}
            animate={{ backgroundColor: playing ? ["#5a3a28", "#ff5500"] : "#5a3a28" }}
            transition={playing ? { duration: 0.2, delay: (i / WAVE.length) * 2.4, repeat: Infinity, repeatDelay: 2.4, repeatType: "reverse" } : { duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}
