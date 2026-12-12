"use client";
import Image from "next/image";
import { LuBookOpen, LuSignal } from "react-icons/lu";
import { WEB_APP_URL } from "@/lib/button-styles";
import { useEffect, useState } from "react";

const EXPLORE_COURSES_URL =
  "https://api.ar-rashad.app/api/v1/courses/explore-courses";

interface Course {
  courseName: string;
  slug: string;
  courseBanner?: string;
  description: string;
  coursePrice?: number;
  courseInstructor: string;
  courseDiscount?: number;
  courseLevel: string;
  totalLessons: number;
}

interface CourseResponse {
  meta: {
    pageNumber: number;
    limit: number;
    totalPages: number;
  };
  data: Course[];
}

function formatPrice(price?: number): string {
  if (price === undefined) return "See details";
  if (price === 0) return "Free";
  return `₦${price.toLocaleString("en-NG")}`;
}

export default function CurriculumExplorer() {
  const [activeTab, setActiveTab] = useState("all");
  const [courses, setCourses] = useState<Course[]>([]);
  const [rotationPage, setRotationPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCourses() {
      try {
        const firstResponse = await fetch(EXPLORE_COURSES_URL, {
          signal: controller.signal,
        });
        if (!firstResponse.ok) {
          throw new Error(`Failed to load courses (${firstResponse.status}).`);
        }

        const firstPage: CourseResponse = await firstResponse.json();
        const allCourses = [...firstPage.data];

        for (
          let pageNumber = firstPage.meta.pageNumber + 1;
          pageNumber <= firstPage.meta.totalPages;
          pageNumber += 1
        ) {
          const pageUrl = new URL(EXPLORE_COURSES_URL);
          pageUrl.searchParams.set("pageNumber", String(pageNumber));
          pageUrl.searchParams.set("limit", String(firstPage.meta.limit));

          const pageResponse = await fetch(pageUrl, {
            signal: controller.signal,
          });
          if (!pageResponse.ok) {
            throw new Error(`Failed to load courses (${pageResponse.status}).`);
          }

          const page: CourseResponse = await pageResponse.json();
          allCourses.push(...page.data);
        }

        setCourses(allCourses);
      } catch (cause) {
        if (controller.signal.aborted) return;
        setError(
          cause instanceof Error ? cause.message : "Failed to load courses.",
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadCourses();
    return () => controller.abort();
  }, []);

  const levels = [...new Set(courses.map((course) => course.courseLevel))].sort();
  const tabs = [
    { id: "all", label: "All Courses", count: courses.length },
    ...levels.map((level) => ({
      id: level,
      label: level,
      count: courses.filter((course) => course.courseLevel === level).length,
    })),
  ];
  const visibleCourses =
    activeTab === "all"
      ? courses
      : courses.filter((course) => course.courseLevel === activeTab);
  const pageCount = Math.ceil(visibleCourses.length / 6);
  const displayedCourses =
    visibleCourses.length <= 6
      ? visibleCourses
      : Array.from({ length: 6 }, (_, index) => {
          const courseIndex = (rotationPage * 6 + index) % visibleCourses.length;
          return visibleCourses[courseIndex];
        });

  useEffect(() => {
    if (pageCount <= 1) return;

    const timer = window.setInterval(() => {
      setRotationPage((page) => (page + 1) % pageCount);
    }, 120_000);

    return () => window.clearInterval(timer);
  }, [activeTab, pageCount]);

  if (isLoading) {
    return (
      <p role="status" className="text-sm text-ink-secondary">
        Loading courses...
      </p>
    );
  }

  if (error) {
    return (
      <p role="alert" className="text-sm text-ink-secondary">
        {error}
      </p>
    );
  }

  if (courses.length === 0) {
    return (
      <p className="text-sm text-ink-secondary">
        No courses are available right now.
      </p>
    );
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Explore courses"
        className="hide-scrollbar mb-6 flex items-center gap-1 overflow-x-auto border-b border-border-light"
      >
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveTab(tab.id);
                setRotationPage(0);
              }}
              className={`-mb-px flex cursor-pointer items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-3 text-sm font-medium transition ${
                active
                  ? "border-brand text-ink"
                  : "border-transparent text-ink-secondary hover:text-ink"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`grid min-w-5 place-items-center rounded px-1.5 py-0.5 text-[10px] font-semibold tabular-nums ${
                  active
                    ? "bg-neutral-900 text-white"
                    : "bg-surface-muted text-ink-secondary"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {displayedCourses.map((course) => (
          <article
            key={course.slug}
            className="animate-fade-in group relative flex h-full flex-col overflow-hidden rounded-lg border border-border-light bg-white transition duration-200 hover:border-neutral-900 hover:shadow-[3px_3px_0_0_#111]"
          >
            <div className="relative flex h-36 items-center justify-center overflow-hidden border-b border-border-light bg-gradient-to-br from-[#e9ecfb] via-white to-[#f5f7fa]">
              {course.courseBanner && (
                <Image
                  src={course.courseBanner}
                  alt=""
                  width={640}
                  height={360}
                  unoptimized
                  className="absolute inset-0 size-full object-cover"
                />
              )}
              {course.courseBanner && (
                <div
                  className="absolute inset-0 bg-neutral-900/25"
                  aria-hidden="true"
                />
              )}
              <span className="absolute left-3 top-3 rounded-[3px] bg-neutral-900/75 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                Courses
              </span>
              <span className="absolute right-3 top-3 rounded-[3px] border border-border-light bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-brand">
                {/* {formatPrice(course.coursePrice)}
                {course.courseDiscount ? ` · ${course.courseDiscount}% off` : ""} */}
                See details
              </span>
              
            </div>

            <div className="flex flex-1 flex-col gap-2.5 p-4">
              <h3 className="text-base font-semibold leading-snug text-ink">
                <a
                  href={`${WEB_APP_URL}student/${course.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="after:absolute after:inset-0 after:content-[''] focus:outline-none"
                >
                  {course.courseName}
                </a>
              </h3>

              <p className="line-clamp-3 text-xs leading-relaxed text-ink-secondary">
                {course.description}
              </p>

              <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-ink-secondary">
                  <span className="inline-flex items-center gap-1">
                    <LuBookOpen
                      className="size-3 text-brand"
                      aria-hidden="true"
                    />
                    {course.totalLessons} lessons
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <LuSignal
                      className="size-3 text-brand"
                      aria-hidden="true"
                    />
                    {course.courseLevel}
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
