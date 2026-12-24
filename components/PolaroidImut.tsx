"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { content, type PolaroidItem } from "@/data/content";
import type { StickerKey } from "@/data/stickers";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import {
  NextLink,
  PageSpread,
  PhotoArt,
  StickerImg,
  WashiTape,
} from "./ScrapbookBits";

const backColors = ["#f6d7dc", "#d9e8d0", "#f8e9b8", "#d3e5f3"];
const photoStickers: StickerKey[] = [
  "heartBeat",
  "sparkles",
  "heartSparkle",
  "star",
];

function PolaroidCard({
  item,
  index,
  angle,
}: {
  item: PolaroidItem;
  index: number;
  angle: number;
}) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(item.foto) && !imgFailed;

  const front = (
    <div className="flex h-full w-full flex-col bg-[#fffdf7] p-3 pb-4 shadow-[0_14px_26px_-16px_rgba(74,59,48,0.55)] ring-1 ring-ink/10">
      <div className="relative flex-1 overflow-hidden bg-rose-soft/40">
        {showPhoto && item.foto ? (
          <Image
            src={item.foto}
            alt={`Polaroid: ${item.caption}`}
            fill
            sizes="(max-width: 640px) 80vw, 270px"
            className="object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <PhotoArt variant={index} emoji={item.emoji} />
        )}
        <StickerImg
          name={photoStickers[index % photoStickers.length]}
          size={40}
          className="absolute right-1.5 top-1.5 z-10 h-9 w-9"
        />
      </div>
      <p className="mt-3 text-center font-type text-xs text-ink sm:text-sm">
        {item.caption}
      </p>
      <p className="text-center font-hand text-lg leading-none text-ink-soft">
        ketuk buat balik
      </p>
    </div>
  );

  const back = (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center shadow-[0_14px_26px_-16px_rgba(74,59,48,0.55)] ring-1 ring-ink/10"
      style={{ backgroundColor: backColors[index % backColors.length] }}
    >
      <span aria-hidden="true" className="text-3xl leading-none">
        {item.emoji}
      </span>
      <p className="font-hand text-3xl leading-tight text-ink">
        {item.caption}
      </p>
      <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-ink/20" />
      <p className="text-[0.95rem] leading-relaxed text-ink">
        {item.detail}
      </p>
      <div className="flex items-center gap-2">
        <StickerImg
          name="heartSparkle"
          size={26}
          className="heartbeat h-6 w-6"
        />
        <p className="font-hand text-lg leading-none text-rose-deep">
          balik lagi?
        </p>
      </div>
    </div>
  );

  return (
    <div
      className="flex justify-center transition-[scale] duration-300 hover:scale-[1.04]"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <button
        type="button"
        onClick={() => setFlipped((value) => !value)}
        aria-pressed={flipped}
        aria-label={`${item.caption}: ${
          flipped ? "balik ke depan" : "lihat catatan di belakang"
        }`}
        className="relative block h-[350px] w-full max-w-[270px] cursor-pointer [perspective:1200px] sm:h-[370px]"
      >
        <motion.div
          className="relative h-full w-full [transform-style:preserve-3d]"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
        >
          <div className="absolute inset-0 [backface-visibility:hidden]">
            {front}
          </div>
          <div className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
            {back}
          </div>
        </motion.div>
      </button>
    </div>
  );
}

export default function PolaroidImut() {
  const angles = [-2, 2, 1.5, -1.5];

  return (
    <PageSpread id="polaroid" labelledBy="judul-polaroid" tint="sky">
      <div className="relative px-5 py-12 sm:px-10 sm:py-16 md:px-14">
        <header className="relative mx-auto max-w-xl text-center">
          <Parallax
            className="absolute -left-2 -top-10 sm:-left-10"
            range={14}
          >
            <StickerImg
              name="smileHearts"
              size={64}
              className="floaty floaty-slow h-14 w-14 sm:h-16 sm:w-16"
            />
          </Parallax>
          <Parallax
            className="absolute -right-1 -top-8 sm:-right-8"
            range={18}
          >
            <StickerImg
              name="star"
              size={44}
              className="h-10 w-10 sm:h-12 sm:w-12"
            />
          </Parallax>
          <Parallax range={8}>
            <h2
              id="judul-polaroid"
              className="font-hand text-4xl leading-tight text-ink sm:text-5xl md:text-6xl"
            >
              {content.polaroidSection.judul}
            </h2>
            <p className="mt-3 text-ink/85">
              {content.polaroidSection.ajakan}
            </p>
          </Parallax>
          <WashiTape
            variant="sky"
            className="left-1/2 top-0 w-24 -translate-x-1/2 -rotate-2"
          />
        </header>

        <div className="mx-auto mt-9 grid max-w-2xl gap-9 sm:grid-cols-2 sm:gap-10">
          {content.polaroid.map((item, i) => (
            <Reveal key={item.caption} delay={i * 0.07} rotate={i % 2 ? 3 : -3}>
              <Parallax range={i % 2 === 0 ? 16 : -14}>
                <PolaroidCard
                  item={item}
                  index={i}
                  angle={angles[i % angles.length]}
                />
              </Parallax>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-9 text-center md:text-right">
          <div className="flex items-center justify-center gap-3 md:justify-end">
            <StickerImg name="chick" size={44} className="h-11 w-11" />
            <NextLink href="#surat">ada surat buat kamu</NextLink>
            <StickerImg
              name="cat"
              size={44}
              className="wiggle wiggle-slow h-10 w-10"
              style={{ animationDelay: "0.5s" }}
            />
          </div>
        </Reveal>
      </div>
    </PageSpread>
  );
}
