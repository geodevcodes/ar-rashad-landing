"use client";
import Image, { type StaticImageData } from "next/image";
import PrayingTimeImage from "@/public/prayertime.png";
import { LuBookOpen, LuSignal } from "react-icons/lu";
import { WEB_APP_URL } from "@/lib/button-styles";
import PrayingImage from "@/public/praying.png";
import QuranImage from "@/public/quran.png";
import AudioImage from "@/public/audio.png";
import { useState } from "react";

type PillarTab = "all" | "courses" | "quran" | "worship";

interface LearningTrack {
  id: string;
  category: Exclude<PillarTab, "all">;
  tag: string;
  title: string;
  description: string;
  metaLeft: string;
  metaRight: string;
  badgeText: string;
  icon: StaticImageData;
  iconAlt: string;
  tint: string;
}

const TABS: { id: PillarTab; label: string; count?: number }[] = [
  { id: "all", label: "All Features", count: 6 },
  { id: "courses", label: "Structured Courses", count: 2 },
  { id: "quran", label: "Qur'an & Audio", count: 2 },
  { id: "worship", label: "Daily Worship", count: 2 },
];

const TRACKS: LearningTrack[] = [
  {
    id: "tajweed-hifz",
    category: "courses",
    tag: "Courses",
    title: "Tajweed, Hifz & Islamic Studies",
    description:
      "Learn step by step with structured video lessons, classroom replays, quizzes, and certificates you earn upon completion.",
    metaLeft: "Video + Quiz",
    metaRight: "All Levels",
    badgeText: "Structured",
    icon: PrayingTimeImage,
    iconAlt: "Structured courses icon",
    tint: "from-[#e9ecfb] via-white to-[#f5f7fa]",
  },
  {
    id: "arabic-foundations",
    category: "courses",
    tag: "Arabic",
    title: "Arabic Language Foundations",
    description:
      "Build real reading and comprehension confidence from the alphabet and everyday vocabulary to understanding the Qur'an.",
    metaLeft: "Guided modules",
    metaRight: "Beginner → Adv",
    badgeText: "Self-paced",
    icon: QuranImage,
    iconAlt: "Arabic course icon",
    tint: "from-[#fdeee8] via-white to-[#f5f7fa]",
  },
  {
    id: "quran-reader",
    category: "quran",
    tag: "Qur'an",
    title: "Distraction-Free Qur'an Reader",
    description:
      "Browse smoothly by Surah or Juz with a clean reading surface built for calm daily recitation and effortless focus.",
    metaLeft: "114 Surahs",
    metaRight: "By Surah & Juz",
    badgeText: "Reader",
    icon: QuranImage,
    iconAlt: "Qur'an reader icon",
    tint: "from-[#e6f0fb] via-white to-[#f5f7fa]",
  },
  {
    id: "trusted-reciters",
    category: "quran",
    tag: "Audio",
    title: "12+ Trusted Qur'an Reciters",
    description:
      "Listen to AbdulBaset, As-Sudais, Al-Husary, Mishari Al-'Afasy, and more in Murattal, Mujawwad, and Muallim styles.",
    metaLeft: "12+ Qaari",
    metaRight: "Offline-friendly",
    badgeText: "Audio",
    icon: AudioImage,
    iconAlt: "Audio reciters icon",
    tint: "from-[#eef6f2] via-white to-[#f5f7fa]",
  },
  {
    id: "daily-duas",
    category: "worship",
    tag: "Duas",
    title: "Authentic Daily Duas & Adhkar",
    description:
      "Find supplications for morning, evening, travel, and every moment of your day — neatly organized and easy to revisit.",
    metaLeft: "Daily Adhkar",
    metaRight: "Always handy",
    badgeText: "Organized",
    icon: PrayingImage,
    iconAlt: "Daily duas icon",
    tint: "from-[#fdeee8] via-white to-[#f5f7fa]",
  },
  {
    id: "prayer-calendar",
    category: "worship",
    tag: "Routine",
    title: "Prayer Timings, Calendar & Reminders",
    description:
      "See upcoming prayer times at a glance, follow important Islamic dates, and set gentle notifications for your routine.",
    metaLeft: "Live timings",
    metaRight: "Daily habits",
    badgeText: "Sync",
    icon: PrayingTimeImage,
    iconAlt: "Prayer timings icon",
    tint: "from-[#e9ecfb] via-white to-[#f5f7fa]",
  },
];

export default function CurriculumExplorer() {
  const [activeTab, setActiveTab] = useState<PillarTab>("all");

  const visibleTracks =
    activeTab === "all"
      ? TRACKS
      : TRACKS.filter((item) => item.category === activeTab);

  return (
    <div>
      {/* Underline tabs inspired by CoursesHome */}
      <div
        role="tablist"
        aria-label="Explore Ar-Rashad features"
        className="hide-scrollbar mb-6 flex items-center gap-1 overflow-x-auto border-b border-border-light"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`-mb-px flex cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-3 text-sm font-medium transition ${
                active
                  ? "border-brand text-ink"
                  : "border-transparent text-ink-secondary hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  className={`grid min-w-5 place-items-center rounded px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                    active
                      ? "bg-neutral-900 text-white"
                      : "bg-surface-muted text-ink-secondary"
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* CourseCard-style tactile grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleTracks.map((track) => (
          <article
            key={track.id}
            className="animate-fade-in group relative flex h-full flex-col overflow-hidden rounded-lg border border-border-light bg-white transition duration-200 hover:border-neutral-900 hover:shadow-[3px_3px_0_0_#111]"
          >
            {/* Card top header */}
            <div
              className={`relative flex h-36 items-center justify-center border-b border-border-light bg-gradient-to-br ${track.tint}`}
            >
              <span className="absolute left-3 top-3 rounded-[3px] bg-neutral-900/75 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                {track.tag}
              </span>
              <span className="absolute right-3 top-3 rounded-[3px] border border-border-light bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-brand">
                {track.badgeText}
              </span>
              <div className="grid size-16 place-items-center rounded-xl border border-border-light bg-white shadow-xs transition duration-300 group-hover:scale-105">
                <Image
                  src={track.icon}
                  alt={track.iconAlt}
                  width={44}
                  height={44}
                  className="size-10 object-contain"
                />
              </div>
            </div>

            {/* Card body */}
            <div className="flex flex-1 flex-col gap-2.5 p-4">
              <h3 className="text-base font-semibold leading-snug text-ink">
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:content-[''] focus:outline-none"
                >
                  {track.title}
                </a>
              </h3>

              <p className="text-xs leading-relaxed text-ink-secondary">
                {track.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-secondary">
                  <span className="inline-flex items-center gap-1">
                    <LuBookOpen
                      className="size-3 text-brand"
                      aria-hidden="true"
                    />
                    {track.metaLeft}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LuSignal
                      className="size-3 text-brand"
                      aria-hidden="true"
                    />
                    {track.metaRight}
                  </span>
                </div>

                <span className="inline-flex h-7 shrink-0 items-center rounded-md border border-neutral-900 bg-white px-2.5 text-[11px] font-semibold text-ink transition group-hover:bg-neutral-900 group-hover:text-white">
                  Explore
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
