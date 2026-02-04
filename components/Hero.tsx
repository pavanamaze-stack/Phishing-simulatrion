"use client";

type HeroProps = {
  onPrimaryCtaClick?: () => void;
};

export function Hero({ onPrimaryCtaClick }: HeroProps) {
  return (
    <section
      id="home"
      className="bg-white"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-24">
        {/* Left column */}
        <div className="flex-1 space-y-6">
          <p className="inline-flex items-center rounded-full bg-burgundy/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-burgundy">
            Enterprise Cybersecurity Platform
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Revolutionizing Cybersecurity Risk Assessment
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Identify risks, train users, and strengthen your digital security
            posture with a modern, data-driven platform built for security-first
            teams.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={onPrimaryCtaClick}
              className="inline-flex items-center justify-center rounded-full bg-burgundy px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-burgundy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              Get Started
            </button>
            <button className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-burgundy hover:text-burgundy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-white">
              Learn More
            </button>
          </div>
          <div className="flex flex-wrap gap-6 pt-2 text-xs text-slate-500 sm:text-sm">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>Continuous risk monitoring</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              <span>Human-centric security training</span>
            </div>
          </div>
        </div>

        {/* Right column - Illustration Card */}
        <div className="flex-1">
          <div className="mx-auto max-w-md rounded-3xl border border-slate-100 bg-white/80 p-6 shadow-soft backdrop-blur-sm sm:p-8">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                Live Risk Overview
              </p>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                Secure
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="col-span-2 rounded-2xl bg-gradient-to-br from-burgundy to-slate-900 p-4 text-white shadow-inner">
                <p className="text-xs font-medium text-white/70">
                  Organization Risk Score
                </p>
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  92
                  <span className="ml-1 text-sm font-normal text-white/80">
                    /100
                  </span>
                </p>
                <p className="mt-1 text-xs text-emerald-100">
                  +12% improvement this quarter
                </p>
              </div>
              <div className="flex flex-col justify-between rounded-2xl bg-slate-50 p-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Training completion
                  </p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">
                    87%
                  </p>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-slate-200">
                  <div className="h-1.5 w-[87%] rounded-full bg-burgundy" />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-medium text-slate-700">Phishing</p>
                <p className="mt-1 text-slate-500">Simulation coverage</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  98%
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-medium text-slate-700">Users trained</p>
                <p className="mt-1 text-slate-500">Last 30 days</p>
                <p className="mt-2 text-sm font-semibold text-slate-900">
                  1,240
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="font-medium text-slate-700">Incidents</p>
                <p className="mt-1 text-slate-500">Prevented this month</p>
                <p className="mt-2 text-sm font-semibold text-emerald-700">
                  326
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

