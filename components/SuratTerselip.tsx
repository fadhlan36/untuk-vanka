"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { content } from "@/data/content";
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
  WashiTape,
} from "./ScrapbookBits";

export default function SuratTerselip() {
  const surat = content.surat;
  const fullText = useMemo(() => surat.paragraf.join("\n\n"), [surat]);

  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(0);
  const [openedOnce, setOpenedOnce] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open || prefersReducedMotion()) return;

    let i = 0;
    const id = window.setInterval(() => {
      i += 2;
      setTyped(Math.min(i, fullText.length));
      if (i >= fullText.length) window.clearInterval(id);
    }, 12);
    timerRef.current = id;

    return () => window.clearInterval(id);
  }, [open, fullText]);

  const done = typed >= fullText.length;

  const openLetter = () => {
    setTyped(prefersReducedMotion() ? fullText.length : 0);
    setOpen(true);
    if (!openedOnce) {
      setOpenedOnce(true);
      void celebrate(1.2);
    }
  };

  const skipTyping = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setTyped(fullText.length);
  };

  return (
    <PageSpread id="surat" labelledBy="judul-surat" tint="lilac">
      <div className="relative px-5 py-12 sm:px-10 sm:py-16 md:px-14">
        <header className="relative mx-auto max-w-xl text-center">
          <Parallax
            className="absolute -left-2 -top-10 sm:-left-10"
            range={14}
          >
            <StickerImg
              name="loveLetter"
              size={64}
              className="h-14 w-14 sm:h-16 sm:w-16"
            />
          </Parallax>
          <Parallax
            className="absolute -right-1 -top-8 sm:-right-8"
            range={18}
          >
            <StickerImg
              name="hearts"
              size={48}
              className="h-11 w-11 sm:h-12 sm:w-12"
            />
          </Parallax>
          <SparkleDoodle className="twinkle absolute right-0 top-1 hidden h-5 w-5 text-rose sm:block" />
          <Parallax range={8}>
            <h2
              id="judul-surat"
              className="font-hand text-5xl leading-tight text-ink sm:text-6xl"
            >
              {surat.judul}
            </h2>
            <p className="mt-3 text-ink/85">{surat.ajakan}</p>
          </Parallax>
        </header>

        <Parallax className="w-full" range={14}>
          <div className="mt-7 flex min-h-[430px] flex-col items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            {!open ? (
              <motion.div
                key="envelope"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.97 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="flex w-full flex-col items-center"
              >
                <button
                  type="button"
                  onClick={openLetter}
                  aria-label={`Buka surat untuk ${content.nama}`}
                  className="group block w-[min(100%,360px)] cursor-pointer text-center"
                >
                  <span className="relative mx-auto block w-full -rotate-1 transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-2 group-hover:scale-[1.03]">
                    <WashiTape
                      variant="rose"
                      className="-left-3 -top-3 w-20 -rotate-12"
                    />
                    <StickerImg
                      name="ribbon"
                      size={44}
                      className="wiggle wiggle-slow absolute -right-4 -top-6 z-10 h-11 w-11"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <svg
                      viewBox="0 0 320 200"
                      className="h-auto w-full drop-shadow-[0_18px_18px_rgba(74,59,48,0.22)]"
                      aria-hidden="true"
                    >
                      <rect
                        x="6"
                        y="8"
                        width="308"
                        height="184"
                        rx="14"
                        fill="#d9b98c"
                        stroke="#8f6a3e"
                        strokeOpacity="0.4"
                        strokeWidth="2"
                      />
                      <path
                        d="M8 16 L160 122 L312 16"
                        fill="#c9a67c"
                        stroke="#8f6a3e"
                        strokeOpacity="0.32"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M10 190 L124 104 M310 190 L196 104"
                        stroke="#8f6a3e"
                        strokeOpacity="0.26"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <circle
                        cx="160"
                        cy="122"
                        r="26"
                        fill="#a9526b"
                        stroke="#fbf3e6"
                        strokeWidth="4"
                      />
                      <path
                        d="M160 132c-8-6-14-11-14-18 0-4.5 3.4-7.5 7.4-7.5 2.7 0 5.1 1.4 6.6 3.8 1.5-2.4 3.9-3.8 6.6-3.8 4 0 7.4 3 7.4 7.5 0 7-6 12-14 18Z"
                        fill="#fbf3e6"
                      />
                    </svg>
                    <span className="absolute left-1/2 top-[24%] -translate-x-1/2 font-hand text-2xl leading-none text-ink sm:text-3xl">
                      untuk Vanka
                    </span>
                  </span>
                  <span className="mt-4 flex items-center justify-center gap-2 font-hand text-2xl text-rose-deep underline decoration-rose decoration-2 underline-offset-4">
                    <StickerImg
                      name="chick"
                      size={40}
                      className="h-9 w-9"
                    />
                    {surat.petunjuk}
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: 26, rotate: -1 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 18, rotate: 1 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="w-full max-w-2xl"
              >
                <div className="relative rounded-[6px] bg-cream px-5 py-8 shadow-[0_18px_30px_-18px_rgba(74,59,48,0.55)] ring-1 ring-ink/10 sm:px-10 sm:py-10">
                  <WashiTape
                    variant="rose"
                    className="-top-3 left-1/2 w-28 -translate-x-1/2 -rotate-1"
                  />
                  <StickerImg
                    name="heartSparkle"
                    size={48}
                    className="absolute -left-4 -top-6 z-10 h-12 w-12"
                  />

                  <div
                    aria-hidden="true"
                    className="absolute right-6 top-6 hidden h-14 w-12 rotate-3 items-center justify-center border-2 border-dashed border-rose-deep/50 bg-rose-soft/40 text-rose-deep sm:flex"
                  >
                    <HeartDoodle className="h-5 w-5" filled />
                  </div>

                  <div className="relative mt-2 font-type text-[0.95rem] leading-7 text-ink">
                    <p
                      aria-hidden="true"
                      className="invisible whitespace-pre-line"
                    >
                      {fullText}
                    </p>
                    <p
                      aria-hidden="true"
                      className="absolute inset-0 whitespace-pre-line"
                    >
                      {fullText.slice(0, typed)}
                      {!done ? (
                        <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.15em] animate-pulse bg-ink" />
                      ) : null}
                    </p>
                    <p className="sr-only">{fullText}</p>
                  </div>

                  <div
                    className={`mt-6 flex items-end justify-between gap-4 transition-opacity duration-500 ${
                      done ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden={!done}
                  >
                    <p className="font-hand text-2xl leading-none text-ink-soft">
                      pelan-pelan ya bacanya
                    </p>
                    <p className="flex items-center gap-1 font-hand text-3xl leading-none text-rose-deep">
                      <StickerImg
                        name="smileHearts"
                        size={34}
                        className="bob bob-slow h-8 w-8"
                        style={{ animationDelay: "0.4s" }}
                      />
                      — {surat.tandaTangan}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                  {!done ? (
                    <button
                      type="button"
                      onClick={skipTyping}
                      className="min-h-11 rounded-full border-2 border-ink/15 bg-paper px-5 py-2 font-hand text-xl text-ink-soft transition duration-200 hover:-rotate-1 hover:scale-105 hover:border-rose-deep hover:text-rose-deep"
                    >
                      {surat.tampilkanSemua}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="min-h-11 rounded-full border-2 border-ink/15 bg-paper px-5 py-2 font-hand text-xl text-ink-soft transition duration-200 hover:-rotate-1 hover:scale-105 hover:border-rose-deep hover:text-rose-deep"
                  >
                    {surat.lipatLagi}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          </div>
        </Parallax>

        <Reveal className="mt-6 text-center md:text-right">
          <div className="flex items-center justify-center gap-3 md:justify-end">
            <StickerImg name="music" size={44} className="h-10 w-10" />
            <NextLink href="#penutup">halaman terakhir</NextLink>
            <StickerImg name="hearts" size={40} className="h-9 w-9" />
          </div>
        </Reveal>
      </div>
    </PageSpread>
  );
}
