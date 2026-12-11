"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { LuCheck } from "react-icons/lu";
import Showcase4 from "@/public/showcase/showcase4.png";
import Showcase5 from "@/public/showcase/showcase5.png";
import Showcase6 from "@/public/showcase/showcase6.png";
import Showcase7 from "@/public/showcase/showcase7.png";
import Showcase8 from "@/public/showcase/showcase8.png";
import Showcase13 from "@/public/showcase/showcase13.png";

interface PreviewScreen {
  id: string;
  label: string;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  image: StaticImageData;
}

const SCREENS: PreviewScreen[] = [
  {
    id: "home",
    label: "Home & Courses",
    tag: "HOME TAB",
    title: "Pick up right where you left off",
    summary:
      "Featured live camps, level-organized courses, and recently added replays curated on your home feed.",
    highlights: [
      "Featured course spotlight carousel",
      "Rows organized by level & topic",
      "Synced progress across mobile & web",
    ],
    image: Showcase8,
  },
  {
    id: "library",
    label: "Explore Library",
    tag: "LIBRARY TAB",
    title: "Browse courses, quizzes & certificates",
    summary:
      "Filter by Upcoming, New, Beginner, or Intermediate to find the exact class you want to start next.",
    highlights: [
      "Filter pills for quick discovery",
      "1-on-1 & group classroom support",
      "Earn certificates after passing quizzes",
    ],
    image: Showcase7,
  },
  {
    id: "quran",
    label: "Read Qur'an",
    tag: "QUR'AN READER",
    title: "A calm, focused Arabic reading experience",
    summary:
      "Navigate every Surah or Juz effortlessly with instant search and a clean reading layout.",
    highlights: [
      "Switch between By Surah & By Juz",
      "Quick Surah number search",
      "Resume your last read ayah in one tap",
    ],
    image: Showcase5,
  },
  {
    id: "audio",
    label: "Audio Reciters",
    tag: "AUDIO BOOK",
    title: "12+ renowned reciters in multiple styles",
    summary:
      "Listen to complete 114-Surah recitations in Murattal, Mujawwad, and Muallim modes — even in the background.",
    highlights: [
      "Search and bookmark your favorite Qari",
      "Murattal, Mujawwad & Muallim tags",
      "Offline-friendly audio playback",
    ],
    image: Showcase6,
  },
  {
    id: "learn",
    label: "Daily Learn Hub",
    tag: "LEARN TAB",
    title: "Your daily spiritual toolkit in one view",
    summary:
      "Check your upcoming prayer timing, jump into Read or Audio Qur'an, set reminders, and open daily duas.",
    highlights: [
      "Live upcoming prayer countdown",
      "One-tap access to Duas & Reminders",
      "Resume Reading shortcut banner",
    ],
    image: Showcase4,
  },
  {
    id: "dark",
    label: "Dark Mode",
    tag: "APPEARANCE",
    title: "Comfortable for early Fajr & late-night study",
    summary:
      "Switch seamlessly between light and dark mode inside your Personalisation preferences.",
    highlights: [
      "High-contrast night-friendly palette",
      "Multi-language interface support",
      "Custom notification controls",
    ],
    image: Showcase13,
  },
];

export default function AppPreviewTabs() {
  const [selectedId, setSelectedId] = useState(SCREENS[0].id);
  const current = SCREENS.find((s) => s.id === selectedId) ?? SCREENS[0];

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
      {/* Screen selector cards */}
      <div className="space-y-2.5" role="tablist" aria-label="App screens">
        {SCREENS.map((screen) => {
          const active = screen.id === current.id;
          return (
            <button
              key={screen.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(screen.id)}
              className={`w-full cursor-pointer rounded-lg border p-4 text-left transition duration-150 ${
                active
                  ? "border-neutral-900 bg-white shadow-[3px_3px_0_0_#111]"
                  : "border-border-light bg-white/75 hover:border-neutral-400 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-ink">
                  {screen.label}
                </span>
                <span
                  className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${
                    active
                      ? "bg-brand text-white"
                      : "bg-surface-muted text-ink-secondary"
                  }`}
                >
                  {screen.tag}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {screen.summary}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected screen display */}
      <div className="rounded-lg border border-border-light bg-white p-6 shadow-xs sm:p-8">
        <div
          key={current.id}
          className="animate-fade-in flex flex-col items-center gap-6 sm:flex-row lg:flex-col"
        >
          <div className="w-52 shrink-0 sm:w-56">
            <Image
              src={current.image}
              alt={`${current.label} — Ar-Rashad app preview`}
              className="h-auto w-full drop-shadow-xl"
              sizes="(max-width: 640px) 208px, 224px"
            />
          </div>

          <div className="w-full border-t border-border-light pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-brand">
              {current.tag}
            </p>
            <h3 className="mt-1 font-heading text-xl text-ink">
              {current.title}
            </h3>
            <ul className="mt-3 space-y-2">
              {current.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2 text-xs text-ink-secondary"
                >
                  <LuCheck
                    className="mt-0.5 size-3.5 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
