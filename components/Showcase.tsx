import Image from "next/image";
import Link from "next/link";
import {
  LuArrowUpRight,
  LuBell,
  LuCalendar,
  LuCompass,
  LuLayers,
  LuSparkles,
} from "react-icons/lu";
import QuranImage from "@/public/quran.png";
import Showcase3 from "@/public/showcase/showcase3.png";
import Showcase8 from "@/public/showcase/showcase8.png";
import AppPreviewTabs from "@/components/AppPreviewTabs";
import CurriculumExplorer from "@/components/CurriculumExplorer";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import StoreBadges from "@/components/StoreBadges";
import {
  CONTAINER,
  WEB_APP_URL,
  btnOutline,
  btnPrimary,
} from "@/lib/button-styles";

const CONSISTENCY_PILLARS = [
  {
    icon: LuCalendar,
    tag: "Calendar",
    title: "Islamic Calendar",
    description:
      "Keep track of important Hijri dates, Ramadan series, and live study milestones right alongside your weekly schedule.",
  },
  {
    icon: LuLayers,
    tag: "Continuity",
    title: "Synced Progress",
    description:
      "Start a lesson on your phone, continue reading on another device, and bookmark favorite courses for when you need them.",
  },
  {
    icon: LuBell,
    tag: "Habits",
    title: "Gentle Reminders",
    description:
      "Thoughtful notifications for upcoming prayer timings, daily duas, and ongoing lessons without feeling overwhelmed.",
  },
];

export default function Showcase() {
  return (
    <main>
      {/* Hero Band — inspired by CoursesHome editorial grid header */}
      <section className="border-b border-border-light bg-grid">
        <div className={`${CONTAINER} py-12 sm:py-16 lg:py-20`}>
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-[4px] border border-border-light bg-white px-2.5 py-1 shadow-xs">
                <Image
                  src={QuranImage}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 object-contain"
                />
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
                  Web • iOS • Android
                </span>
              </div>

              <h1 className="font-heading text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
                Read, learn, and grow in your deen every day.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                Ar-Rashad Academy brings structured courses in Qur&apos;an,
                Tajweed, Arabic, and Islamic Studies together with a
                distraction-free Qur&apos;an reader, trusted reciters, and daily
                duas — all in one calm companion.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnPrimary}
                >
                  Start Learning on Web
                  <LuArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
                <Link href="#preview" className={btnOutline}>
                  Preview the App
                </Link>
              </div>

              <div className="mt-6">
                <StoreBadges />
                <p className="mt-2.5 text-xs text-ink-secondary">
                  Free to start • Offline-friendly recitations • Sync across
                  devices
                </p>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
              <div className="relative flex items-center justify-center gap-4">
                <div className="w-48 sm:w-56 lg:w-60">
                  <Image
                    src={Showcase8}
                    alt="Ar-Rashad Academy app home screen showing courses"
                    priority
                    className="h-auto w-full drop-shadow-2xl"
                    sizes="(max-width: 640px) 192px, 240px"
                  />
                </div>
                <div className="hidden w-40 translate-y-8 sm:block lg:w-44">
                  <Image
                    src={Showcase3}
                    alt="Ar-Rashad Academy onboarding screen"
                    priority
                    className="h-auto w-full drop-shadow-xl"
                    sizes="176px"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Guidance Strip — directly inspired by CoursesHome */}
          <div className="mt-10 rounded-lg border border-border-light bg-gradient-to-r from-[#fdeee8] via-white to-[#e9ecfb] p-4 sm:mt-12 sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-xs ring-1 ring-black/5">
                  <LuSparkles className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Not sure where to begin?
                  </p>
                  <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-ink-secondary">
                    Start with beginner-friendly courses in Tajweed, Qur&apos;an
                    recitation, and Arabic, or open the Qur&apos;an reader and
                    daily duas right away.
                  </p>
                </div>
              </div>
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} shrink-0`}
              >
                Browse Courses on Web
                <LuArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight Carousel Band */}
      <section className={`${CONTAINER} py-14 sm:py-16`}>
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              Spotlight
            </p>
            <h2 className="mt-1 font-heading text-3xl tracking-tight text-ink sm:text-4xl">
              One academy, built around your day
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            Designed so structured study and everyday worship sit side by side.
          </p>
        </div>

        <FeaturedCarousel />
      </section>

      {/* Curriculum & Pillars Explorer — inspired by CoursesHome tabs + CourseCard */}
      <section
        id="tracks"
        className="scroll-mt-20 border-y border-border-light bg-white/60 py-14 sm:py-16"
      >
        <div className={CONTAINER}>
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
                Everything Inside
              </p>
              <h2 className="mt-1 font-heading text-3xl tracking-tight text-ink sm:text-4xl">
                Explore courses, Qur&apos;an &amp; daily worship
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-secondary">
              Filter by what you want to explore first — from guided classes to
              trusted Qari recitations.
            </p>
          </div>

          <CurriculumExplorer />
        </div>
      </section>

      {/* Interactive In-App Screen Preview */}
      <section id="preview" className={`${CONTAINER} scroll-mt-20 py-14 sm:py-16`}>
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              In-App Preview
            </p>
            <h2 className="mt-1 font-heading text-3xl tracking-tight text-ink sm:text-4xl">
              See what&apos;s waiting inside
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-secondary">
            Tap any tab to inspect the real mobile experience — light or dark.
          </p>
        </div>

        <AppPreviewTabs />
      </section>

      {/* Consistency Pillars */}
      <section
        id="features"
        className="scroll-mt-20 border-t border-border-light bg-white/60 py-14 sm:py-16"
      >
        <div className={CONTAINER}>
          <div className="mb-8 max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
              Everyday Consistency
            </p>
            <h2 className="mt-1 font-heading text-3xl tracking-tight text-ink sm:text-4xl">
              Built for steady, distraction-free learning
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {CONSISTENCY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-lg border border-border-light bg-white p-5 transition duration-200 hover:border-neutral-900 hover:shadow-[3px_3px_0_0_#111]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-md border border-border-light bg-surface text-brand">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-secondary">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Download CTA Band */}
      <section id="download" className={`${CONTAINER} scroll-mt-20 py-14 sm:py-16`}>
        <div className="rounded-lg border border-border-light bg-gradient-to-r from-[#fdeee8] via-white to-[#e9ecfb] p-6 sm:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-4 grid size-11 place-items-center rounded-lg bg-white text-brand shadow-xs ring-1 ring-black/5">
              <LuCompass className="size-5" aria-hidden="true" />
            </div>
            <h2 className="font-heading text-3xl tracking-tight text-ink sm:text-4xl">
              Start your learning journey today
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Sign in on the web platform or download Ar-Rashad Academy on iOS
              and Android to carry your courses, Qur&apos;an, trusted reciters,
              and daily duas wherever life takes you.
            </p>
            <div className="mt-6 flex flex-col items-center gap-4">
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={btnPrimary}
              >
                Start Learning on Web
                <LuArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <StoreBadges centered />
            </div>
            <p className="mt-4 text-xs text-ink-secondary">
              Questions or support? Write to us at{" "}
              <a
                href="mailto:support@ar-rashad.app"
                className="font-medium text-brand hover:underline"
              >
                support@ar-rashad.app
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
