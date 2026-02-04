"use client";

export function CoursesAboutSection() {
  return (
    <section
      id="courses"
      aria-labelledby="courses-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_minmax(0,1fr)] lg:items-start">
          {/* Courses / training focus */}
          <div>
            <h2
              id="courses-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Courses Designed for Modern Cyber Threats
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              CyberSecure delivers curated learning paths for every role in your
              organization, from executives to frontline staff. Short, engaging
              modules fit naturally into the workday while keeping users ahead
              of evolving threats.
            </p>
            <dl className="mt-6 grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                <dt className="font-semibold">Role-based paths</dt>
                <dd className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Tailored content for employees, admins, developers, and
                  leadership.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                <dt className="font-semibold">Micro-learning</dt>
                <dd className="mt-1 text-xs text-slate-600 sm:text-sm">
                  5–10 minute modules with practical, real-world scenarios.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                <dt className="font-semibold">Assessments</dt>
                <dd className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Knowledge checks and quizzes that reinforce secure behaviors.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
                <dt className="font-semibold">Compliance-ready</dt>
                <dd className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Support for ISO 27001, SOC 2, HIPAA, and more.
                </dd>
              </div>
            </dl>
          </div>

          {/* About section */}
          <div
            id="about"
            aria-label="About CyberSecure"
            className="rounded-3xl border border-slate-100 bg-slate-50/80 p-6 shadow-sm sm:p-7"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-burgundy">
              About CyberSecure
            </p>
            <p className="mt-2 text-base font-semibold text-slate-900">
              A security partner focused on people, not just technology.
            </p>
            <p className="mt-3 text-sm text-slate-600">
              We built CyberSecure to close the gap between sophisticated
              security tools and the humans who use them. Our platform combines
              behavioral science, real-world threat intelligence, and
              enterprise-grade engineering.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-burgundy" />
                <span>
                  Trusted by security and IT leaders across highly regulated
                  industries.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-burgundy" />
                <span>
                  Designed for privacy-first deployments and global teams.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

