"use client";

import { motion, type Transition } from "motion/react";
import { content } from "@/data/content";
import Parallax from "./Parallax";
import {
  HeartDoodle,
  NextLink,
  PageSpread,
  PhotoArt,
  SparkleDoodle,
  SquiggleUnderline,
  StickerImg,
  StickyNote,
  WashiTape,
} from "./ScrapbookBits";

export default function HalamanAwal({
  active,
  instant,
}: {
  active: boolean;
  instant: boolean;
}) {
  const ease = (delay: number, duration = 0.55): Transition =>
    instant
      ? { duration: 0 }
      : { duration, delay, ease: [0.22, 1, 0.36, 1] };

  const pop = (delay: number): Transition =>
    instant
      ? { duration: 0 }
      : { type: "spring", stiffness: 240, damping: 18, delay };

  const show = { opacity: 1, y: 0, rotate: 0, scale: 1 };

  return (
    <PageSpread id="halaman-awal" labelledBy="judul-halaman-awal" tint="rose">
      <div className="relative px-5 py-12 sm:px-10 sm:py-16 md:px-14">
        <WashiTape
          variant="rose"
          className="-left-6 top-8 w-28 -rotate-45"
        />

        <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-8">
          <div className="relative z-10 text-center md:text-left">
            <StickerImg
              name="sparkles"
              size={44}
              className="twinkle twinkle-slow absolute -top-5 right-4 hidden h-10 w-10 sm:block"
            />

            <motion.div
              initial={false}
              animate={
                active
                  ? show
                  : { opacity: 0, y: 18, rotate: -1.5, scale: 1 }
              }
              transition={ease(0.04)}
            >
              <span className="font-hand text-2xl text-ink-soft">
                buku kecil dari aku
              </span>
              <h2
                id="judul-halaman-awal"
                tabIndex={-1}
                className="mt-1 font-hand text-6xl leading-[0.95] text-ink focus:outline-none sm:text-7xl"
              >
                {content.halamanAwal.judul}{" "}
                <StickerImg
                  name="tulip"
                  size={60}
                  priority
                  className="inline-block h-12 w-12 -translate-y-1 align-middle sm:h-16 sm:w-16"
                />
              </h2>
              <SquiggleUnderline className="mx-auto mt-2 h-4 w-52 text-rose md:mx-0" />
            </motion.div>

            <motion.div
              initial={false}
              animate={
                active
                  ? { opacity: 1, y: 0, rotate: 0 }
                  : { opacity: 0, y: 16, rotate: 0 }
              }
              transition={ease(0.16)}
            >
              <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-ink/90 sm:text-lg md:mx-0">
                {content.halamanAwal.pembuka}
              </p>
              <p className="mt-5 font-hand text-3xl text-rose-deep">
                — {content.pengirim}{" "}
                <StickerImg
                  name="heartBeat"
                  size={28}
                  className="inline-block h-7 w-7 align-middle"
                />
              </p>
            </motion.div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative mx-auto flex flex-col items-center pt-2">
              <HeartDoodle className="bob absolute -left-2 top-0 hidden h-8 w-8 text-rose sm:block" />
              <SparkleDoodle className="twinkle twinkle-slow absolute -right-1 top-6 h-6 w-6 text-butter" />

              <Parallax
                className="absolute -right-3 -top-4 z-20 sm:-right-7"
                range={10}
              >
                <motion.div
                  initial={false}
                  animate={
                    active
                      ? show
                      : { opacity: 0, y: 0, rotate: -25, scale: 0.3 }
                  }
                  transition={pop(0.56)}
                >
                  <StickerImg
                    name="chick"
                    size={64}
                    className="h-14 w-14 sm:h-16 sm:w-16"
                  />
                </motion.div>
              </Parallax>

              <Parallax
                className="absolute -left-4 top-12 z-20 sm:-left-9"
                range={16}
              >
                <motion.div
                  initial={false}
                  animate={
                    active
                      ? show
                      : { opacity: 0, y: 0, rotate: 18, scale: 0.3 }
                  }
                  transition={pop(0.64)}
                >
                  <StickerImg
                    name="hearts"
                    size={48}
                    className="h-10 w-10 sm:h-12 sm:w-12"
                  />
                </motion.div>
              </Parallax>

              <motion.div
                className="relative w-full"
                initial={false}
                animate={
                  active
                    ? show
                    : { opacity: 0, y: 36, rotate: 8, scale: 0.86 }
                }
                transition={pop(0.28)}
              >
                <Parallax range={16}>
                  <div className="relative mx-auto w-[min(100%,270px)] rotate-[3deg] bg-[#fffdf7] p-3 pb-11 shadow-[0_16px_28px_-16px_rgba(74,59,48,0.6)] ring-1 ring-ink/10 transition duration-300 hover:rotate-[1deg] hover:scale-[1.03]">
                    <WashiTape
                      variant="sage"
                      className="-top-3 left-1/2 w-24 -translate-x-1/2 -rotate-2"
                    />
                    <div className="aspect-square overflow-hidden">
                      <PhotoArt variant={0} emoji="🌷" />
                    </div>
                    <p className="absolute inset-x-3 bottom-3 text-center font-type text-xs text-ink-soft sm:text-sm">
                      {content.halamanAwal.captionPolaroid}
                    </p>
                  </div>
                </Parallax>
              </motion.div>

              <motion.div
                className="relative z-10 mt-5 w-[min(100%,265px)] self-center sm:-ml-4 sm:self-start"
                initial={false}
                animate={
                  active
                    ? show
                    : { opacity: 0, y: 26, rotate: -9, scale: 0.9 }
                }
                transition={pop(0.46)}
              >
                <Parallax range={26}>
                  <StickyNote
                    color="butter"
                    className="rotate-[-3deg] transition duration-300 hover:rotate-0"
                  >
                    <WashiTape
                      variant="rose"
                      className="-top-3 right-6 w-16 rotate-3"
                    />
                    <p className="font-hand text-2xl leading-tight text-ink">
                      {content.halamanAwal.tempelan}
                    </p>
                    <motion.div
                      className="absolute -bottom-5 -left-4"
                      initial={false}
                      animate={
                        active
                          ? show
                          : { opacity: 0, y: 0, rotate: -18, scale: 0.3 }
                      }
                      transition={pop(0.82)}
                    >
                      <StickerImg
                        name="smileHearts"
                        size={44}
                        className="floaty floaty-slow h-11 w-11"
                      />
                    </motion.div>
                  </StickyNote>
                </Parallax>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-8 flex items-center justify-center gap-3 md:justify-end"
          initial={false}
          animate={
            active
              ? { opacity: 1, y: 0, rotate: 0, scale: 1 }
              : { opacity: 0, y: 12, rotate: 0, scale: 1 }
          }
          transition={ease(0.74)}
        >
          <StickerImg
            name="cat"
            size={44}
            className="wiggle wiggle-slow h-10 w-10"
            style={{ animationDelay: "0.4s" }}
          />
          <NextLink href="#semangat">lanjut ke catatan semangat</NextLink>
          <StickerImg
            name="blossom"
            size={40}
            className="bob bob-slow h-9 w-9"
            style={{ animationDelay: "0.2s" }}
          />
        </motion.div>
      </div>
    </PageSpread>
  );
}
