"use client";

const features = [
  {
    title: "Risk Scoring Engine",
    description:
      "Quantify cyber risk across users, devices, and applications with a transparent scoring model.",
    icon: "⚙️"
  },
  {
    title: "Real-World Training",
    description:
      "Simulated phishing, micro-courses, and scenario-based learning modeled on real attack patterns.",
    icon: "🧠"
  },
  {
    title: "Admin Analytics",
    description:
      "Drill into completion rates, incident trends, and team-level risk to guide investment.",
    icon: "📈"
  },
  {
    title: "Secure Platform",
    description:
      "Enterprise-grade security with data encryption, SSO readiness, and granular access controls.",
    icon: "🔐"
  }
];

export function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
          >
            Everything You Need to Elevate Security Readiness
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            CyberSecure brings together the core capabilities required to reduce
            cyber risk at scale, without adding friction for your teams.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-burgundy/70 hover:shadow-soft focus-within:-translate-y-1"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-burgundy/10 text-xl text-burgundy">
                <span aria-hidden>{feature.icon}</span>
              </div>
              <h3 className="mt-4 text-sm font-semibold text-slate-900 sm:text-base">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

