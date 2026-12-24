"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "semangat", label: "Semangat", color: "#f8e9b8" },
  { id: "polaroid", label: "Polaroid", color: "#d3e5f3" },
  { id: "surat", label: "Surat", color: "#e4dbf4" },
  { id: "penutup", label: "Akhir", color: "#f6d7dc" },
];

const spyIds = ["halaman-awal", ...sections.map((section) => section.id)];

export default function BookmarkNav() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = spyIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Halaman scrapbook">
      <div className="fixed bottom-3 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full bg-paper/95 px-2 py-1 shadow-[0_10px_24px_-12px_rgba(74,59,48,0.6)] ring-1 ring-ink/15 backdrop-blur-sm xl:hidden">
        {sections.map((section) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 font-hand text-lg leading-none text-ink transition-colors ${
                isActive ? "shadow-[inset_0_0_0_1.5px_rgba(169,82,107,0.45)]" : ""
              }`}
              style={
                isActive
                  ? { backgroundColor: section.color }
                  : undefined
              }
            >
              {section.label}
            </a>
          );
        })}
      </div>

      <div className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex">
        {sections.map((section, index) => {
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "location" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-l-2xl rounded-r-md border border-ink/10 px-4 py-2 font-hand text-xl leading-none text-ink shadow-[0_4px_10px_-6px_rgba(74,59,48,0.55)] ring-1 ring-paper transition duration-200 hover:-translate-x-1.5 ${
                isActive
                  ? "-translate-x-2 shadow-[0_8px_16px_-8px_rgba(74,59,48,0.6)]"
                  : ""
              } ${index % 2 === 0 ? "-rotate-1" : "rotate-1"}`}
              style={{ backgroundColor: section.color }}
            >
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-ink/30"
              />
              {section.label}
            </a>
          );
        })}
      </div>
    </nav>
  );
}
