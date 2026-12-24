"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { content, type Catatan } from "@/data/content";
import { celebrate } from "@/lib/celebrate";
import { prefersReducedMotion } from "@/lib/motionPrefs";
import Parallax from "./Parallax";
import Reveal from "./Reveal";
import {
  HeartDoodle,
  NextLink,
  PageSpread,
  SparkleDoodle,
  StickerImg,
  StickyNote,
  WashiTape,
} from "./ScrapbookBits";

export default function CatatanSemangat() {
  const notes = content.catatanSemangat;
  const [index, setIndex] = useState<number | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [count, setCount] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const draw = () => {
    if (isDrawing || notes.length === 0) return;
    setIsDrawing(true);

    let next = 0;
    if (notes.length > 1) {
      do {
        next = Math.floor(Math.random() * notes.length);
      } while (next === index);
    }

    timerRef.current = window.setTimeout(
      () => {
        setIndex(next);
        setCount((c) => c + 1);
        setIsDrawing(false);
        void celebrate(1);
      },
      prefersReducedMotion() ? 0 : 200,
    );
  };

  const note: Catatan | null = index === null ? null : notes[index];

  return (
    <PageSpread id="semangat" labelledBy="judul-semangat" tint="butter">
      <div className="relative px-5 py-12 sm:px-10 sm:py-16 md:px-14">
        <header className="relative mx-auto max-w-xl text-center">
          <WashiTape
            variant="butter"
            className="left-1/2 top-0 w-24 -translate-x-1/2 -rotate-2"
          />
          <Parallax
            className="absolute -left-2 -top-9 sm:-left-8"
            range={12}
          >
            <StickerImg
              name="blossom"
              size={56}
              className="floaty floaty-slow h-12 w-12 sm:h-14 sm:w-14"
            />
          </Parallax>
          <Parallax
            className="absolute -right-1 -top-8 sm:-right-6"
            range={18}
          >
            <StickerImg
              name="sparkles"
              size={44}
              className="h-10 w-10 sm:h-12 sm:w-12"
            />
          </Parallax>
          <Parallax range={8}>
            <h2
              id="judul-semangat"
              className="font-hand text-5xl leading-tight text-ink sm:text-6xl"
            >
              {content.catatanSection.judul}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-ink/85">
              {content.catatanSection.ajakan}
            </p>
          </Parallax>
        </header>

        <div className="mt-10 flex flex-col items-center gap-6 sm:mt-8">
          <Parallax className="w-full max-w-md" range={16}>
            <div className="relative flex min-h-[340px] w-full items-center justify-center">
            <StickerImg
              name="music"
              size={40}
              className="absolute -left-2 top-2 z-20 hidden h-9 w-9 sm:block"
            />
            <Parallax
              className="absolute -right-1 bottom-2 z-20"
              range={10}
            >
              <StickerImg
                name="heartSparkle"
                size={44}
                className="h-11 w-11"
              />
            </Parallax>

            <motion.div
              key={count}
              className="absolute -top-12 right-1 z-20 sm:-top-14 sm:right-4"
              initial={false}
              animate={
                count > 0
                  ? {
                      y: [0, -16, 0],
                      rotate: [0, -8, 8, 0],
                      scale: [1, 1.1, 1],
                    }
                  : {}
              }
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <StickerImg
                name="bear"
                size={72}
                priority
                className="h-14 w-14 sm:h-16 sm:w-16"
              />
              {count > 0 ? (
                <motion.span
                  key={count}
                  initial={{ opacity: 0, scale: 0.5, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 16 }}
                  className="absolute -left-12 top-2 font-hand text-2xl whitespace-nowrap text-rose-deep sm:-left-14 sm:text-3xl"
                >
                  yeay!
                </motion.span>
              ) : null}
            </motion.div>

            <div
              aria-hidden="true"
              className="absolute h-[84%] w-[100%] rotate-[4deg] bg-[#d9e8d0] shadow-[0_10px_20px_-14px_rgba(74,59,48,0.4)]"
            />
            <div
              aria-hidden="true"
              className="absolute h-[88%] w-[104%] -rotate-[3deg] bg-[#f6d7dc] shadow-[0_10px_20px_-14px_rgba(74,59,48,0.4)]"
            />

            <AnimatePresence mode="wait" initial={false}>
              {note ? (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 18, rotate: -6, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
                  exit={{ opacity: 0, y: -14, rotate: 4, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="relative z-10 w-full max-w-[360px]"
                >
                  <StickyNote
                    color={note.warna}
                    className="flex min-h-[290px] w-full flex-col justify-center"
                  >
                    <WashiTape
                      variant="stripe"
                      className="-top-3 left-1/2 w-20 -translate-x-1/2 -rotate-2"
                    />
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="text-3xl leading-none"
                      >
                        {note.emoji}
                      </span>
                      <p className="text-base font-semibold leading-snug text-ink sm:text-lg">
                        {note.semangat}
                      </p>
                    </div>
                    <div className="my-4 border-t border-dashed border-ink/20" />
                    <p className="font-hand text-[1.55rem] leading-tight text-ink sm:text-[1.7rem]">
                      {note.gombal}
                    </p>
                    <HeartDoodle className="mt-3 h-5 w-5 text-rose-deep" />
                  </StickyNote>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 w-full max-w-[360px]"
                >
                  <StickyNote
                    color="butter"
                    className="flex min-h-[290px] w-full flex-col items-center justify-center text-center"
                  >
                    <SparkleDoodle className="twinkle twinkle-slow h-7 w-7 text-ink/30" />
                    <p className="mt-3 font-hand text-3xl leading-tight text-ink">
                      Tumpukan catatan siap ditarik...
                    </p>
                    <p className="mt-2 text-sm text-ink-soft">
                      ada {notes.length} catatan kecil di dalamnya
                    </p>
                  </StickyNote>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </Parallax>

          <p className="sr-only" aria-live="polite">
            {note ? `Catatan: ${note.semangat} ${note.gombal}` : ""}
          </p>

          <button
            type="button"
            onClick={draw}
            disabled={isDrawing}
            aria-busy={isDrawing}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-rose-deep px-7 py-3 text-base font-semibold text-cream shadow-[0_6px_0_#7f3d50] transition duration-200 hover:-rotate-1 hover:scale-105 active:translate-y-1 active:scale-95 active:shadow-[0_2px_0_#7f3d50] disabled:cursor-wait disabled:opacity-80 disabled:hover:rotate-0 disabled:hover:scale-100"
          >
            <StickerImg
              name="heartSparkle"
              size={22}
              className="h-5 w-5"
            />
            {isDrawing
              ? "Mengambil catatan…"
              : note
                ? "Ambil catatan lain"
                : "Ambil satu catatan"}
          </button>

          <p className="min-h-8 font-hand text-xl text-ink-soft">
            {count > 0 ? `catatan ke-${count}` : ""}
          </p>
        </div>

        <Reveal className="mt-6 text-center md:text-right">
          <div className="flex items-center justify-center gap-3 md:justify-end">
            <StickerImg
              name="teddy"
              size={44}
              className="wiggle wiggle-slow h-11 w-11"
              style={{ animationDelay: "0.3s" }}
            />
            <NextLink href="#polaroid">lihat polaroid-nya</NextLink>
            <StickerImg
              name="star"
              size={40}
              className="h-9 w-9"
            />
          </div>
        </Reveal>
      </div>
    </PageSpread>
  );
}
