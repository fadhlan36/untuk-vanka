"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import type { StickerKey } from "@/data/stickers";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";
import { StickerImg } from "./ScrapbookBits";

type Slot = {
  left: string;
  top: string;
  size: string;
  x: number;
  y: number;
  tilt: number;
  anim?: string;
  delay: number;
};

const layout: Slot[] = [
  {
    left: "1%",
    top: "28%",
    size: "h-8 w-8 sm:h-10 sm:w-10",
    x: 24,
    y: 26,
    tilt: 10,
    anim: "floaty floaty-slow",
    delay: 0,
  },
  {
    left: "10%",
    top: "56%",
    size: "h-10 w-10 sm:h-12 sm:w-12",
    x: -18,
    y: -22,
    tilt: 14,
    delay: 0.12,
  },
  {
    left: "20%",
    top: "12%",
    size: "h-7 w-7 sm:h-9 sm:w-9",
    x: 32,
    y: 30,
    tilt: 12,
    anim: "twinkle twinkle-slow",
    delay: 0.24,
  },
  {
    left: "29%",
    top: "47%",
    size: "h-9 w-9 sm:h-11 sm:w-11",
    x: -26,
    y: -16,
    tilt: 9,
    delay: 0.36,
  },
  {
    left: "39%",
    top: "16%",
    size: "h-10 w-10 sm:h-12 sm:w-12",
    x: 20,
    y: 24,
    tilt: 15,
    anim: "wiggle wiggle-slow",
    delay: 0.48,
  },
  {
    left: "49%",
    top: "52%",
    size: "h-8 w-8 sm:h-10 sm:w-10",
    x: -32,
    y: -24,
    tilt: 11,
    delay: 0.6,
  },
  {
    left: "59%",
    top: "18%",
    size: "h-9 w-9 sm:h-11 sm:w-11",
    x: 28,
    y: 22,
    tilt: 13,
    delay: 0.72,
  },
  {
    left: "69%",
    top: "50%",
    size: "h-10 w-10 sm:h-12 sm:w-12",
    x: -22,
    y: -26,
    tilt: 10,
    anim: "floaty floaty-slow",
    delay: 0.84,
  },
  {
    left: "79%",
    top: "14%",
    size: "h-8 w-8 sm:h-10 sm:w-10",
    x: 24,
    y: 26,
    tilt: 14,
    delay: 0.96,
  },
  {
    left: "87%",
    top: "44%",
    size: "h-9 w-9 sm:h-11 sm:w-11",
    x: -28,
    y: -18,
    tilt: 12,
    anim: "bob bob-slow",
    delay: 1.08,
  },
];

function StreamSticker({
  name,
  slot,
  progress,
  tilt,
  reverse,
  reduced,
}: {
  name: StickerKey;
  slot: Slot;
  progress: MotionValue<number>;
  tilt: MotionValue<number>;
  reverse: boolean;
  reduced: boolean;
}) {
  const x = useTransform(
    progress,
    [0, 1],
    reverse ? [-slot.x, slot.x] : [slot.x, -slot.x],
  );
  const y = useTransform(progress, [0, 1], [slot.y, -slot.y]);
  const rotate = useTransform(tilt, [-1, 0, 1], [-slot.tilt, 0, slot.tilt]);

  return (
    <motion.div
      className="absolute"
      style={{
        left: slot.left,
        top: slot.top,
        ...(reduced ? {} : { x, y, rotate }),
      }}
      initial={{ opacity: 0, scale: 0.35 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 18,
        delay: reduced ? 0 : slot.delay * 0.55,
      }}
    >
      <StickerImg
        name={name}
        size={48}
        className={`${slot.size} ${slot.anim ?? ""}`}
        style={{ animationDelay: `${slot.delay}s` }}
      />
    </motion.div>
  );
}

export default function StickerStream({
  items,
  reverse = false,
}: {
  items: StickerKey[];
  reverse?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionSafe();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });
  const tilt = useTransform(
    smoothVelocity,
    [-1800, 0, 1800],
    [-1, 0, 1],
    { clamp: true },
  );

  const slots = layout.slice(0, Math.min(items.length, layout.length));

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-anim-scope=""
      className="relative h-[130px] overflow-hidden sm:h-[150px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(246,215,220,0.32) 20%, rgba(248,233,184,0.28) 50%, rgba(217,232,208,0.32) 80%, transparent)",
        }}
      />
      {slots.map((slot, i) => (
        <StreamSticker
          key={`${i}-${items[i]}`}
          name={items[i]}
          slot={slot}
          progress={scrollYProgress}
          tilt={tilt}
          reverse={reverse}
          reduced={reduced}
        />
      ))}
    </div>
  );
}
