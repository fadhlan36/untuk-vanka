"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { content } from "@/data/content";
import { celebrate } from "@/lib/celebrate";
import Parallax from "./Parallax";
import {
  HeartDoodle,
  PageSpread,
  SparkleDoodle,
  StickerImg,
  StickyNote,
  WashiTape,
} from "./ScrapbookBits";

export default function Penutup() {
  const [revealed, setRevealed] = useState(false);
  const penutup = content.penutup;

  const reveal = () => {
    setRevealed(true);
    void celebrate(1.6);
  };

  return (
    <PageSpread id="penutup" labelledBy="judul-penutup" tint="rose">
      <div className="relative px-5 py-12 text-center sm:px-10 sm:py-16 md:px-14">
        <SparkleDoodle className="twinkle absolute left-8 top-8 hidden h-6 w-6 text-butter sm:block" />
        <SparkleDoodle className="twinkle absolute bottom-12 right-10 hidden h-5 w-5 text-sage sm:block" />

        <div className="relative mx-auto max-w-xl">
          <Parallax
            className="absolute -left-1 -top-12 sm:-left-8 sm:-top-14"
            range={14}
          >
            <StickerImg
              name="party"
              size={64}
              className="h-12 w-12 sm:h-14 sm:w-14"
            />
          </Parallax>
          <Parallax
            className="absolute -right-1 -top-10 sm:-right-6"
            range={18}
          >
            <StickerImg
              name="hearts"
              size={48}
              className="h-11 w-11 sm:h-12 sm:w-12"
            />
          </Parallax>

          <Parallax range={8}>
            <h2
              id="judul-penutup"
              className="font-hand text-5xl leading-tight text-ink sm:text-6xl"
            >
              {penutup.judul}
            </h2>
            <p className="mx-auto mt-4 max-w-md text-ink/85">
              {penutup.teks}
            </p>
          </Parallax>

          <Parallax className="w-full" range={14}>
            <div className="mt-8 flex min-h-[260px] flex-col items-center justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {revealed ? (
                <motion.div
                  key="pesan"
                  initial={{ opacity: 0, y: 16, rotate: -3, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, rotate: -1, scale: 1 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative w-full max-w-sm"
                >
                  <StickerImg
                    name="party"
                    size={52}
                    className="absolute -right-5 -top-8 z-20 h-12 w-12"
                  />
                  <StickerImg
                    name="teddy"
                    size={56}
                    className="floaty floaty-slow absolute -bottom-7 -left-5 z-20 h-14 w-14"
                  />
                  <StickyNote color="rose">
                    <WashiTape
                      variant="sage"
                      className="-top-3 left-1/2 w-20 -translate-x-1/2 -rotate-2"
                    />
                    <p className="font-hand text-[1.65rem] leading-tight text-ink">
                      {penutup.pesan}
                    </p>
                    <HeartDoodle
                      className="heartbeat mx-auto mt-4 h-6 w-6 text-rose-deep"
                      filled
                    />
                  </StickyNote>
                </motion.div>
              ) : (
                <motion.div
                  key="tombol"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center justify-center gap-3 sm:gap-5"
                >
                  <StickerImg
                    name="bunny"
                    size={56}
                    className="wiggle wiggle-slow h-14 w-14 sm:h-16 sm:w-16"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <button
                    type="button"
                    onClick={reveal}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-rose-deep px-7 py-3 text-base font-semibold text-cream shadow-[0_6px_0_#7f3d50] transition duration-200 hover:-rotate-1 hover:scale-105 active:translate-y-1 active:scale-95 active:shadow-[0_2px_0_#7f3d50]"
                  >
                    <StickerImg
                      name="heartBeat"
                      size={22}
                      className="h-5 w-5"
                    />
                    {penutup.tombol}
                  </button>
                  <StickerImg
                    name="cat"
                    size={52}
                    className="bob bob-slow h-12 w-12 sm:h-14 sm:w-14"
                    style={{ animationDelay: "0.5s" }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </Parallax>
        </div>
      </div>
    </PageSpread>
  );
}
