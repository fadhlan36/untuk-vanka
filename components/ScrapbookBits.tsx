import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import type { NoteColor } from "@/data/content";
import { stickers, type StickerKey } from "@/data/stickers";

type WashiVariant = "rose" | "sage" | "butter" | "sky" | "stripe";

const washiStyles: Record<WashiVariant, CSSProperties> = {
  rose: {
    backgroundImage:
      "repeating-linear-gradient(45deg, #e9a6b3 0 7px, #f3c3cc 7px 14px)",
  },
  sage: {
    backgroundImage:
      "repeating-linear-gradient(45deg, #a8c3a0 0 7px, #c3d7bc 7px 14px)",
  },
  butter: {
    backgroundImage:
      "repeating-linear-gradient(45deg, #e9c46a 0 7px, #f3dc9c 7px 14px)",
  },
  sky: {
    backgroundImage:
      "repeating-linear-gradient(45deg, #a7c7e7 0 7px, #c7dcee 7px 14px)",
  },
  stripe: {
    backgroundImage:
      "repeating-linear-gradient(90deg, #f3d9c4 0 10px, #fff4e8 10px 20px)",
  },
};

export function WashiTape({
  variant = "rose",
  className = "",
  style,
}: {
  variant?: WashiVariant;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-5 w-24 opacity-85 shadow-[0_2px_4px_rgba(74,59,48,0.18)] ${className}`}
      style={{
        ...washiStyles[variant],
        clipPath:
          "polygon(0 8%, 4% 0, 96% 0, 100% 10%, 97% 30%, 100% 55%, 97% 78%, 100% 100%, 4% 100%, 0 88%, 3% 65%, 0 42%, 3% 22%)",
        ...style,
      }}
    />
  );
}

const flatStickers = new Set<StickerKey>([
  "bunny",
  "teddy",
  "cat",
  "ribbon",
  "blossom",
  "smileHearts",
]);

export function StickerImg({
  name,
  size = 64,
  className = "",
  style,
  priority = false,
}: {
  name: StickerKey;
  size?: number;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}) {
  const flat = flatStickers.has(name);
  return (
    <Image
      src={stickers[name]}
      alt=""
      width={size}
      height={size}
      unoptimized
      priority={priority}
      aria-hidden="true"
      draggable={false}
      style={style}
      className={`pointer-events-none select-none object-contain ${
        flat ? "sticker-flat" : ""
      } ${className}`}
    />
  );
}

const noteColors: Record<NoteColor, string> = {
  rose: "bg-[#f6d7dc]",
  sage: "bg-[#d9e8d0]",
  butter: "bg-[#f8e9b8]",
  sky: "bg-[#d3e5f3]",
  lilac: "bg-[#e4dbf4]",
};

const foldColors: Record<NoteColor, string> = {
  rose: "bg-[#e3bcc4]",
  sage: "bg-[#c3d7ba]",
  butter: "bg-[#e6d193]",
  sky: "bg-[#b7d0e2]",
  lilac: "bg-[#cfc2e8]",
};

export function StickyNote({
  color = "butter",
  className = "",
  children,
}: {
  color?: NoteColor;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative p-5 pb-9 shadow-[0_14px_24px_-14px_rgba(74,59,48,0.55)] sm:p-6 sm:pb-10 ${noteColors[color]} ${className}`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute bottom-0 right-0 h-6 w-6 ${foldColors[color]}`}
        style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
      />
    </div>
  );
}

const artPalettes = [
  {
    sky: "#fbe0e6",
    hillBack: "#d7e7cf",
    hillFront: "#b3cba8",
    sun: "#fff2cb",
    heart: "#c0697f",
  },
  {
    sky: "#dcecf8",
    hillBack: "#f7dbe0",
    hillFront: "#e9a6b3",
    sun: "#fff7dc",
    heart: "#a9526b",
  },
  {
    sky: "#f8edcc",
    hillBack: "#d9e8d0",
    hillFront: "#e9c46a",
    sun: "#fffbf0",
    heart: "#c0697f",
  },
  {
    sky: "#eae2f8",
    hillBack: "#d3e5f3",
    hillFront: "#c7b8e8",
    sun: "#fff2cb",
    heart: "#8d6fb5",
  },
];

export function PhotoArt({
  variant = 0,
  emoji,
}: {
  variant?: number;
  emoji?: string;
}) {
  const palette = artPalettes[variant % artPalettes.length];

  return (
    <div
      className="relative h-full w-full"
      style={{ backgroundColor: palette.sky }}
    >
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <circle cx="150" cy="48" r="24" fill={palette.sun} />
        <path
          d="M0 148 Q44 118 88 142 T200 132 V200 H0 Z"
          fill={palette.hillBack}
        />
        <path
          d="M0 170 Q56 144 112 168 T200 158 V200 H0 Z"
          fill={palette.hillFront}
        />
        <g
          stroke="#5e7e5a"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M38 164c0-13 0-20 0-30" />
          <path d="M164 178c0-10 0-16 0-24" />
        </g>
        <circle cx="38" cy="128" r="7" fill="#fffdf7" />
        <circle cx="38" cy="128" r="3" fill="#e9c46a" />
        <circle cx="164" cy="148" r="6" fill="#fffdf7" />
        <circle cx="164" cy="148" r="2.5" fill="#e9c46a" />
        <path
          d="M36 40c-3.6-2.8-6-4.8-6-7.8 0-1.9 1.5-3.2 3.2-3.2 1.1 0 2.1.6 2.8 1.6.7-1 1.7-1.6 2.8-1.6 1.7 0 3.2 1.3 3.2 3.2 0 3-2.4 5-6 7.8Z"
          fill={palette.heart}
        />
        <path
          d="M168 34c-2.7-2.1-4.5-3.6-4.5-5.8 0-1.4 1.1-2.4 2.4-2.4.84 0 1.6.44 2.1 1.2.5-.76 1.26-1.2 2.1-1.2 1.3 0 2.4 1 2.4 2.4 0 2.2-1.8 3.7-4.5 5.8Z"
          fill={palette.heart}
        />
      </svg>
      {emoji ? (
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 text-5xl drop-shadow-[0_2px_4px_rgba(74,59,48,0.25)]"
        >
          {emoji}
        </span>
      ) : null}
    </div>
  );
}

export function HeartDoodle({
  className = "",
  filled = false,
}: {
  className?: string;
  filled?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 30" aria-hidden="true" className={className} fill="none">
      <path
        d="M16 27C10 22 3 17 3 10.5 3 6.4 6.1 3.5 9.7 3.5c2.5 0 4.9 1.3 6.3 3.6 1.4-2.3 3.8-3.6 6.3-3.6 3.6 0 6.7 2.9 6.7 7C29 17 22 22 16 27Z"
        fill={filled ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2c.8 6 3 8.2 9 9-6 .8-8.2 3-9 9-.8-6-3-8.2-9-9 6-.8 8.2-3 9-9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function SquiggleUnderline({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M3 10c24-7 40 4 64-1s38-6 58-1 44 5 62-2 22-2 30 1"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type Tint = "rose" | "butter" | "sky" | "sage" | "lilac" | "none";

const tints: Record<Tint, string | undefined> = {
  none: undefined,
  rose: "radial-gradient(62% 50% at 50% 45%, rgba(246,215,220,0.45), transparent 74%)",
  butter:
    "radial-gradient(62% 50% at 50% 45%, rgba(248,233,184,0.45), transparent 74%)",
  sky: "radial-gradient(62% 50% at 50% 45%, rgba(211,229,243,0.45), transparent 74%)",
  sage: "radial-gradient(62% 50% at 50% 45%, rgba(217,232,208,0.45), transparent 74%)",
  lilac:
    "radial-gradient(62% 50% at 50% 45%, rgba(228,219,244,0.45), transparent 74%)",
};

export function PageSpread({
  id,
  labelledBy,
  tint = "none",
  className = "",
  children,
}: {
  id: string;
  labelledBy: string;
  tint?: Tint;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-anim-scope=""
      className={`relative scroll-mt-4 ${className}`}
      style={tints[tint] ? { background: tints[tint] } : undefined}
    >
      {children}
    </section>
  );
}

export function NextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="inline-flex min-h-11 items-center gap-2 py-2 font-hand text-xl text-ink-soft underline decoration-rose decoration-2 underline-offset-4 transition-colors hover:text-rose-deep"
    >
      {children} <span aria-hidden="true">↓</span>
    </a>
  );
}
