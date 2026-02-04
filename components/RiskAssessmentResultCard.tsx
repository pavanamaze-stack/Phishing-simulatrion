"use client";

type RiskAssessmentResultCardProps = {
  scorePercent: number;
  level: "Low" | "Medium" | "High";
  onRetake: () => void;
};

export function RiskAssessmentResultCard({
  scorePercent,
  level,
  onRetake
}: RiskAssessmentResultCardProps) {
  const levelColor =
    level === "Low"
      ? "text-emerald-700 bg-emerald-50 border-emerald-100"
      : level === "Medium"
      ? "text-amber-700 bg-amber-50 border-amber-100"
      : "text-red-700 bg-red-50 border-red-100";

  return (
    <section className="mt-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-semibold text-slate-900">
        Your Cybersecurity Risk Assessment
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        These results are based on your responses. Use them as a starting point
        to prioritize improvements with your security team.
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div
          className={`flex-1 rounded-2xl border px-4 py-3 text-sm ${levelColor}`}
        >
          <p className="text-xs font-semibold uppercase tracking-wide">
            Overall Risk Level
          </p>
          <p className="mt-1 text-2xl font-semibold">
            {level} Risk
          </p>
          <p className="mt-1 text-sm">
            Total score:{" "}
            <span className="font-semibold">{scorePercent}%</span>
          </p>
        </div>
        <div className="flex flex-col gap-2 text-xs text-slate-600 sm:text-sm">
          <p>
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />{" "}
            Low: 0–33%
          </p>
          <p>
            <span className="inline-block h-2 w-2 rounded-full bg-amber-500" />{" "}
            Medium: 34–66%
          </p>
          <p>
            <span className="inline-block h-2 w-2 rounded-full bg-red-500" />{" "}
            High: 67–100%
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">
            Recommended next steps
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600 sm:text-sm">
            <li>
              Prioritize training for categories where you selected higher-risk
              answers.
            </li>
            <li>
              Align internal policies with your organization&apos;s risk
              appetite and compliance requirements.
            </li>
            <li>
              Schedule recurring assessments to monitor improvement over time.
            </li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">How this is used</p>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm">
            In a full deployment, your answers would feed into a richer risk
            scoring engine, combining technical telemetry with human risk
            indicators and training outcomes.
          </p>
          <button
            type="button"
            onClick={onRetake}
            className="mt-3 inline-flex items-center rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-white shadow-soft transition hover:bg-burgundy/90"
          >
            Retake Assessment
          </button>
        </div>
      </div>
    </section>
  );
}

