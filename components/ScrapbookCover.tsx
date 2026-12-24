"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { HeartDoodle, SparkleDoodle, StickerImg, WashiTape } from "./ScrapbookBits";

type ScrapbookCoverProps = {
  opened: boolean;
  onOpen: () => void;
};

export default function ScrapbookCover({ opened, onOpen }: ScrapbookCoverProps) {
  const openButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    openButtonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-desk px-4 py-5"
      role="dialog"
      aria-modal="true"
      aria-label="Sampul scrapbook Untuk Vanka"
      initial={false}
      animate={{ opacity: opened ? 0 : 1 }}
      transition={{ duration: 0.45, delay: opened ? 1.0 : 0 }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 18% 12%, rgba(229,155,168,0.3), transparent 42%), radial-gradient(circle at 84% 80%, rgba(168,195,160,0.34), transparent 46%)",
        }}
      />

      <div className="relative flex flex-col items-center">
        <StickerImg
          name="balloon"
          size={64}
          priority
          className="absolute -right-14 top-10 hidden h-16 w-16 sm:block"
        />
        <StickerImg
          name="sparkles"
          size={44}
          className="absolute -left-14 top-24 hidden h-12 w-12 sm:block"
        />

        <div
          className="relative [perspective:1600px]"
          style={{ width: "min(86vw, 56svh, 400px)", aspectRatio: "3 / 4" }}
        >
          <div
            aria-hidden="true"
            className="paper-texture absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-l-[6px] rounded-r-[22px] px-7 text-center shadow-[0_20px_45px_-22px_rgba(74,59,48,0.6)] ring-1 ring-ink/15"
          >
            <span className="font-hand text-5xl leading-none text-ink">
              Halo, Vanka
            </span>
            <span className="font-hand text-2xl leading-tight text-ink-soft">
              ada banyak catatan kecil
            </span>
            <span className="font-hand text-2xl leading-tight text-rose-deep">
              yang nungguin kamu buka
            </span>
            <div className="mt-1 flex items-center gap-2">
              <HeartDoodle className="h-9 w-9 text-rose-deep" filled />
              <StickerImg
                name="smileHearts"
                size={44}
                className="floaty floaty-slow h-11 w-11"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-y-2 -right-2 w-2 rounded-r-md bg-paper-deep shadow-[0_10px_16px_-10px_rgba(74,59,48,0.5)] ring-1 ring-ink/10"
          />

          <button
            ref={openButtonRef}
            type="button"
            onClick={onOpen}
            disabled={opened}
            aria-label="Buka scrapbook Untuk Vanka"
            className="absolute inset-0 z-10 block cursor-pointer rounded-l-[6px] rounded-r-[22px] transition duration-300 hover:scale-[1.02] active:scale-[0.99] disabled:cursor-default disabled:hover:scale-100"
          >
            <motion.div
              className="relative h-full w-full rounded-l-[6px] rounded-r-[22px] [backface-visibility:hidden]"
              style={{
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }}
              initial={false}
              animate={{ rotateY: opened ? -112 : 0 }}
              transition={{ duration: 0.95, ease: [0.32, 0.72, 0.24, 1] }}
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-l-[6px] rounded-r-[22px] shadow-[0_24px_50px_-20px_rgba(74,59,48,0.65)] ring-1 ring-ink/20"
                style={{
                  background:
                    "linear-gradient(140deg, #d6b487 0%, #c19b69 52%, #ac8352 100%)",
                }}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-6"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(74,59,48,0.38), rgba(74,59,48,0.08))",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-y-4 left-[14px] border-l-2 border-dashed border-[#f8eedc]/45"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-3 rounded-[16px] border border-dashed border-[#f8eedc]/45"
                />

                <div
                  aria-hidden="true"
                  className="absolute right-7 top-0 h-24 w-7 bg-rose-deep shadow-[0_2px_4px_rgba(74,59,48,0.25)]"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)",
                  }}
                />

                <div className="absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-1/2 -rotate-2 bg-paper px-4 py-7 text-center shadow-[0_10px_18px_-12px_rgba(74,59,48,0.6)] ring-1 ring-ink/10">
                  <span className="block font-hand text-2xl leading-none text-ink-soft">
                    untuk
                  </span>
                  <p className="mt-1 font-hand text-6xl leading-[0.95] text-ink">
                    Vanka
                  </p>
                  <span className="mt-3 block font-hand text-xl leading-tight text-rose-deep">
                    buku kecil isinya semangat &amp; sedikit gombal
                  </span>
                  <WashiTape
                    variant="sage"
                    className="-top-3 left-1/2 h-5 w-20 -translate-x-1/2 -rotate-3"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute bottom-7 right-8 flex h-14 w-14 rotate-6 items-center justify-center rounded-full bg-rose shadow-[0_4px_10px_rgba(74,59,48,0.3)] ring-4 ring-paper"
                >
                  <HeartDoodle className="h-7 w-7 text-paper" filled />
                </div>

                <SparkleDoodle className="absolute left-8 top-8 h-6 w-6 text-[#fff4e0]/80" />
                <SparkleDoodle className="absolute bottom-10 left-9 h-4 w-4 text-[#fff4e0]/70" />

                <StickerImg
                  name="bunny"
                  size={60}
                  priority
                  className="wiggle wiggle-slow absolute bottom-6 left-7 h-14 w-14 sm:h-16 sm:w-16"
                  style={{ animationDelay: "0.3s" }}
                />
                <StickerImg
                  name="heartBeat"
                  size={36}
                  className="absolute right-28 top-6 h-9 w-9"
                />
              </div>
            </motion.div>
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <StickerImg
            name="chick"
            size={40}
            priority
            className="h-10 w-10"
          />
          <p className="font-hand text-2xl text-ink">
            tekan sampulnya buat buka
          </p>
          <StickerImg
            name="hearts"
            size={36}
            priority
            className="h-9 w-9"
          />
        </div>
      </div>
    </motion.div>
  );
}
