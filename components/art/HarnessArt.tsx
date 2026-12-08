"use client";

import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/asset";
import type { ArtProps } from "../ProjectPanel";

const SESSION = [
  { text: "> smooth out the ball interpolation jitter", tone: "text-white" },
  { text: "● Read  BallSync.cs", tone: "text-teal-200/80" },
  { text: "● Edit  Interpolation.cs  +18 −6", tone: "text-teal-200/80" },
  { text: "● Bash  just test  ·  412 passed", tone: "text-teal-200/80" },
  { text: "✓ committed · pushed · PR CI green", tone: "text-[#a78bfa]" },
];

// The harness screenshot in a window frame, with a Claude Code session that plays out on hover.
export function HarnessArt({ active }: ArtProps) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-[21px] bg-[#0d0f16]">
      <div className="absolute -top-1/3 -left-1/4 size-[80%] rounded-full bg-[#5eead4] opacity-20 blur-[90px]" />
      <div className="absolute -right-1/4 -bottom-1/3 size-[80%] rounded-full bg-[#a78bfa] opacity-25 blur-[90px]" />

      <motion.div
        className="absolute inset-[7%] top-[9%] overflow-hidden rounded-xl border border-violet-300/30 bg-[#11131c] shadow-[0_30px_80px_-20px_rgb(167_139_250/0.45)]"
        animate={active ? { scale: 1.03, y: -6 } : { scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 18 }}
      >
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#1a1d29] px-3 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 truncate font-mono text-[10px] text-white/50">mainframe harness — speed-golf-royale</span>
        </div>
        <img src={asset("/media/harness/session.webp")} alt="A Claude Code session in Mainframe Harness" className="w-full" />
        <div className="art-scanlines opacity-30" />
      </motion.div>

      {/* Claude Code session overlay */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="absolute bottom-[8%] left-[5%] w-[min(80%,440px)] rounded-lg border border-violet-300/40 bg-[#07080f]/90 p-3 font-mono text-[10px] leading-relaxed shadow-[0_0_30px_rgb(167_139_250/0.35)] backdrop-blur sm:text-[11px]"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
          >
            {SESSION.map((line, i) => (
              <motion.div
                key={line.text}
                className={`truncate ${line.tone}`}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 + i * 0.22 }}
              >
                {line.text}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Logo badge with orbiting ring */}
      <motion.div
        className="absolute top-[4%] right-[4%] z-[5] size-[16%] min-w-14"
        animate={active ? { rotate: 0, scale: 1.12 } : { rotate: -8, scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
      >
        <svg className="absolute -inset-[22%] size-[144%] animate-[spin_9s_linear_infinite]" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="46" fill="none" stroke="#a78bfa" strokeWidth="1" strokeDasharray="4 7" opacity="0.7" />
          <circle cx="50" cy="4" r="3" fill="#5eead4" />
        </svg>
        <img src={asset("/media/harness/logo.svg")} alt="" className="relative size-full drop-shadow-[0_0_18px_rgb(167_139_250/0.6)]" />
      </motion.div>
    </div>
  );
}
