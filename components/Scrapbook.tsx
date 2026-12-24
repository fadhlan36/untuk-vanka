"use client";

import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { content } from "@/data/content";
import { prefersReducedMotion } from "@/lib/motionPrefs";
import ScrapbookCover from "./ScrapbookCover";
import ScrollProgress from "./ScrollProgress";
import BookmarkNav from "./BookmarkNav";
import HalamanAwal from "./HalamanAwal";
import CatatanSemangat from "./CatatanSemangat";
import PolaroidImut from "./PolaroidImut";
import SuratTerselip from "./SuratTerselip";
import Penutup from "./Penutup";
import StickerStream from "./StickerStream";
import { HeartDoodle, StickerImg } from "./ScrapbookBits";

export default function Scrapbook() {
  const [opened, setOpened] = useState(false);
  const [coverGone, setCoverGone] = useState(false);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (coverGone) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [coverGone]);

  useEffect(() => {
    if (!opened || coverGone) return;
    const timer = window.setTimeout(() => setCoverGone(true), 1500);
    return () => window.clearTimeout(timer);
  }, [opened, coverGone]);

  useEffect(() => {
    if (opened && coverGone) {
      document
        .getElementById("judul-halaman-awal")
        ?.focus({ preventScroll: true });
    }
  }, [opened, coverGone]);

  useEffect(() => {
    if (!opened) return;
    const scopes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-anim-scope]"),
    );
    if (scopes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle(
            "anim-paused",
            !entry.isIntersecting,
          );
        }
      },
      { rootMargin: "140px 0px" },
    );

    scopes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [opened]);

  const handleOpen = () => {
    const reduced = prefersReducedMotion();
    setInstant(reduced);
    setOpened(true);
    if (reduced) setCoverGone(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      {!coverGone ? (
        <ScrapbookCover opened={opened} onOpen={handleOpen} />
      ) : null}
      {coverGone ? <BookmarkNav /> : null}

      <div
        className="relative pb-5 sm:pb-10"
        inert={!opened}
        aria-hidden={!opened}
      >
        <h1 className="sr-only">
          Untuk {content.nama} — buku kecil isinya semangat dan sedikit gombal
        </h1>

        <div className="relative mx-auto w-full max-w-5xl sm:px-6 sm:pt-6">
          <div className="paper-texture relative overflow-hidden shadow-[0_24px_55px_-30px_rgba(74,59,48,0.55)] ring-1 ring-ink/10 sm:rounded-[32px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-24 -translate-x-1/2 md:block"
              style={{
                background:
                  "linear-gradient(to right, transparent, rgba(74,59,48,0.06), transparent)",
              }}
            />

            <main className="relative">
              <HalamanAwal
                active={opened && coverGone}
                instant={instant}
              />

              <StickerStream
                items={[
                  "heartSparkle",
                  "blossom",
                  "star",
                  "bunny",
                  "heartBeat",
                  "sparkles",
                  "tulip",
                  "cat",
                  "hearts",
                  "ribbon",
                ]}
              />

              <CatatanSemangat />

              <StickerStream
                reverse
                items={[
                  "chick",
                  "hearts",
                  "music",
                  "smileHearts",
                  "star",
                  "teddy",
                  "balloon",
                  "blossom",
                  "loveLetter",
                  "cat",
                ]}
              />

              <PolaroidImut />

              <StickerStream
                items={[
                  "cat",
                  "sparkles",
                  "heartBeat",
                  "bunny",
                  "tulip",
                  "star",
                  "party",
                  "heartSparkle",
                  "ribbon",
                  "hearts",
                ]}
              />

              <SuratTerselip />

              <StickerStream
                reverse
                items={[
                  "loveLetter",
                  "hearts",
                  "star",
                  "bunny",
                  "chick",
                  "sparkles",
                  "teddy",
                  "blossom",
                  "heartSparkle",
                  "cat",
                ]}
              />

              <Penutup />

              <footer className="relative flex flex-col items-center gap-2 px-5 pb-24 pt-2 text-center sm:pb-28 xl:pb-12">
                <HeartDoodle
                  className="heartbeat h-5 w-5 text-rose-deep"
                  filled
                />
                <p className="font-hand text-2xl text-ink">
                  {content.penutup.footer}
                </p>
                <div className="flex items-center gap-2">
                  <StickerImg
                    name="teddy"
                    size={36}
                    className="wiggle wiggle-slow h-8 w-8"
                  />
                  <a
                    href="#halaman-awal"
                    className="inline-flex min-h-11 items-center gap-1 py-1 font-hand text-xl text-ink underline decoration-2 underline-offset-4 hover:text-rose-deep"
                  >
                    kembali ke atas <span aria-hidden="true">↑</span>
                  </a>
                  <StickerImg
                    name="hearts"
                    size={34}
                    className="h-8 w-8"
                  />
                </div>
              </footer>
            </main>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
