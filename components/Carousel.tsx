"use client";

import { useEffect, useState, useRef, TouchEvent } from "react";

type Slide = {
  title: string;
  description: string;
  iconLabel: string;
};

const slides: Slide[] = [
  {
    title: "Risk Assessment",
    description:
      "Analyze vulnerabilities across your environment and receive real-time cybersecurity risk scores.",
    iconLabel: "Shield with check icon"
  },
  {
    title: "Security Training",
    description:
      "Interactive courses and videos tailored to modern cyber threats and user behavior.",
    iconLabel: "Graduation cap icon"
  },
  {
    title: "Analytics & Reports",
    description:
      "Track progress, monitor performance, and improve security readiness with rich insights.",
    iconLabel: "Analytics dashboard icon"
  }
];

export function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const goTo = (index: number) => {
    setCurrent((index + slides.length) % slides.length);
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  useEffect(() => {
    if (isHovered) return;
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(next, 5000);
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, isHovered]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0].clientX;
  };

  const onTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    touchEndX.current = e.changedTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const threshold = 50;
    if (distance > threshold) {
      next();
    } else if (distance < -threshold) {
      prev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <section
      aria-label="Platform capabilities"
      className="bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Built for Modern Security Teams
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
              A unified platform that brings risk scoring, security awareness
              training, and actionable analytics into a single experience.
            </p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-burgundy hover:text-burgundy"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-burgundy hover:text-burgundy"
            >
              ›
            </button>
          </div>
        </div>

        <div
          className="mt-6 overflow-hidden rounded-3xl border border-slate-100 bg-slate-50/60 shadow-soft"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, idx) => (
              <article
                key={slide.title}
                className="flex min-w-full flex-col gap-6 bg-gradient-to-br from-white to-slate-50 px-6 py-8 sm:px-10 sm:py-10 md:flex-row md:items-center"
                aria-hidden={idx !== current}
              >
                <div className="flex-1 space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-burgundy/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-burgundy">
                    <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                    {slide.title}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">
                    {slide.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
                    {slide.description}
                  </p>
                </div>
                <div className="flex flex-1 justify-end">
                  <div className="relative w-full max-w-xs rounded-3xl bg-white p-5 shadow-soft sm:p-6">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-burgundy/10 text-burgundy">
                      <span className="text-lg" aria-hidden>
                        {idx === 0 && "🛡️"}
                        {idx === 1 && "🎓"}
                        {idx === 2 && "📊"}
                      </span>
                      <span className="sr-only">{slide.iconLabel}</span>
                    </div>
                    <div className="space-y-2 text-xs text-slate-600 sm:text-sm">
                      {idx === 0 && (
                        <>
                          <p>Continuously scan endpoints, users, and apps.</p>
                          <p>Get prioritized remediation guidance instantly.</p>
                        </>
                      )}
                      {idx === 1 && (
                        <>
                          <p>Deliver bite-sized learning paths to every user.</p>
                          <p>Measure engagement and knowledge retention.</p>
                        </>
                      )}
                      {idx === 2 && (
                        <>
                          <p>Executive-ready reports in a single click.</p>
                          <p>Track trends across teams, regions, and time.</p>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dots navigation */}
          <div className="flex justify-center gap-2 border-t border-slate-100 bg-white/80 px-4 py-3">
            {slides.map((slide, idx) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                aria-current={idx === current}
                className={`h-2.5 rounded-full transition-all ${
                  idx === current
                    ? "w-6 bg-burgundy"
                    : "w-2.5 bg-slate-300 hover:bg-burgundy/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

