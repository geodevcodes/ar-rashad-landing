"use client";
import { WEB_APP_URL, btnOutline, btnPrimary } from "@/lib/button-styles";
import Image, { type StaticImageData } from "next/image";
import {
  LuArrowUpRight,
  LuAward,
  LuBookOpen,
  LuChevronLeft,
  LuChevronRight,
  LuHeadphones,
  LuSignal,
} from "react-icons/lu";
import Showcase4 from "@/public/showcase/showcase4.png";
import Showcase5 from "@/public/showcase/showcase5.png";
import Showcase8 from "@/public/showcase/showcase8.png";
import BrandLogo from "@/public/brandlogo1.png";
import { useEffect, useState } from "react";
import Link from "next/link";

interface SpotlightSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  tags: string[];
  statOne: string;
  statTwo: string;
  image: StaticImageData;
  imageAlt: string;
  accentClass: string;
}

const SLIDES: SpotlightSlide[] = [
  {
    id: "courses",
    badge: "Courses & Tracks",
    title: "Structured Islamic courses from Beginner to Advanced",
    description:
      "Follow curated lessons in Qur'an Hifz, Tajweed, Arabic, and Islamic Studies. Track your progress across devices, pass quizzes, and earn certificates as you finish.",
    tags: ["Tajweed", "Arabic", "Quizzes", "Certificates"],
    statOne: "Guided video lessons",
    statTwo: "Beginner → Advanced",
    image: Showcase8,
    imageAlt: "Ar-Rashad Academy courses home screen",
    accentClass: "from-[#e9ecfb] via-[#f5f7fa] to-[#fdeee8]",
  },
  {
    id: "quran-audio",
    badge: "Qur'an & Audio",
    title: "Clean Qur'an reader paired with 12+ renowned reciters",
    description:
      "Read seamlessly by Surah or Juz in a calm, distraction-free interface. Switch to Murattal, Mujawwad, or Muallim audio recitations with offline-friendly background playback.",
    tags: ["114 Surahs", "30 Juz", "12+ Qaari", "Background Audio"],
    statOne: "114 Surahs & Juz index",
    statTwo: "Murattal & Mujawwad",
    image: Showcase5,
    imageAlt: "Ar-Rashad Academy Read Quran screen",
    accentClass: "from-[#e6f0fb] via-[#f5f7fa] to-[#eef6f2]",
  },
  {
    id: "daily-deen",
    badge: "Daily Worship",
    title: "Daily duas, live prayer timings, and gentle reminders",
    description:
      "Stay anchored from Fajr to Isha with upcoming prayer countdowns, organized supplications for every moment of the day, and an Islamic calendar that keeps your routine steady.",
    tags: ["Daily Duas", "Prayer Timings", "Hijri Calendar", "Reminders"],
    statOne: "Every daily moment",
    statTwo: "Synced reminders",
    image: Showcase4,
    imageAlt: "Ar-Rashad Academy Learn and prayer timings screen",
    accentClass: "from-[#fdeee8] via-[#f5f7fa] to-[#e9ecfb]",
  },
];

export default function FeaturedCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = SLIDES.length;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  const slide = SLIDES[index] ?? SLIDES[0];

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <div
      aria-roledescription="carousel"
      aria-label="Platform highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        key={slide.id}
        className="animate-fade-in grid overflow-hidden rounded-lg border border-border-light bg-white shadow-xs md:grid-cols-[5fr_6fr]"
      >
        {/* Visual Preview */}
        <div
          className={`relative flex min-h-[260px] items-center justify-center overflow-hidden bg-gradient-to-br ${slide.accentClass} px-6 pt-6`}
        >
          <span className="absolute left-3 top-3 z-10 rounded-[3px] bg-neutral-900/75 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm">
            {slide.badge}
          </span>

          <div className="relative z-0 -mb-6 w-44 transition duration-300 sm:w-48">
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              className="h-auto w-full drop-shadow-xl"
              sizes="(max-width: 768px) 192px, 210px"
            />
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-3.5 p-5 sm:p-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs text-ink-secondary">
              <span className="grid size-6 shrink-0 place-items-center overflow-hidden rounded-full border border-border-light bg-surface">
                <Image
                  src={BrandLogo}
                  alt=""
                  width={20}
                  height={20}
                  className="h-4 w-auto"
                />
              </span>
              <span className="font-medium text-ink">Ar-Rashad Academy</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous highlight"
                className="grid size-7 cursor-pointer place-items-center rounded-md border border-border-light bg-white text-ink transition hover:border-neutral-900"
              >
                <LuChevronLeft className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next highlight"
                className="grid size-7 cursor-pointer place-items-center rounded-md border border-border-light bg-white text-ink transition hover:border-neutral-900"
              >
                <LuChevronRight className="size-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h3 className="font-heading text-2xl leading-snug text-ink sm:text-[1.7rem]">
            {slide.title}
          </h3>

          <p className="text-sm leading-relaxed text-ink-secondary">
            {slide.description}
          </p>

          <ul className="flex flex-wrap items-center gap-1.5">
            {slide.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-[3px] border border-border-light bg-surface/60 px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-border-light pt-4">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
              <span className="inline-flex items-center gap-1.5">
                {slide.id === "quran-audio" ? (
                  <LuHeadphones className="size-3.5 text-brand" aria-hidden="true" />
                ) : slide.id === "daily-deen" ? (
                  <LuAward className="size-3.5 text-brand" aria-hidden="true" />
                ) : (
                  <LuBookOpen className="size-3.5 text-brand" aria-hidden="true" />
                )}
                {slide.statOne}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LuSignal className="size-3.5 text-brand" aria-hidden="true" />
                {slide.statTwo}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <Link href="#preview" className={btnOutline}>
                See Screens
              </Link>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Start Learning
                <LuArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Indicator tabs matching CoursesHome FeaturedCarousel */}
      <div
        className="mt-3.5 flex items-center justify-center"
        role="tablist"
        aria-label="Choose platform highlight"
      >
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={`Show ${s.badge}`}
            onClick={() => setIndex(i)}
            className="grid cursor-pointer place-items-center p-1.5"
          >
            <span
              className={`block h-1.5 rounded-[1px] transition-all duration-300 ${
                i === index ? "w-6 bg-brand" : "w-1.5 bg-neutral-900"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
