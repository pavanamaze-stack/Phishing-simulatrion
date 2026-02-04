"use client";

export function CTASection() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="bg-slate-50"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-100 bg-white px-6 py-10 text-center shadow-soft sm:px-10">
          <h2
            id="cta-heading"
            className="text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl"
          >
            Start Improving Your Cybersecurity Today
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Launch CyberSecure in days, not months. Empower your workforce,
            reduce human risk, and build a culture of security across your
            organization.
          </p>
          <div className="mt-6 flex justify-center">
            <button className="inline-flex items-center justify-center rounded-full bg-burgundy px-7 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-burgundy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-white">
              Create Free Account
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

