"use client";

type RiskAssessmentProgressProps = {
  currentIndex: number;
  totalQuestions: number;
};

export function RiskAssessmentProgress({
  currentIndex,
  totalQuestions
}: RiskAssessmentProgressProps) {
  const completed = currentIndex + 1;
  const percent = Math.round((completed / totalQuestions) * 100);

  return (
    <aside className="mb-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft sm:mb-0">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Assessment Progress
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-900">
        Question {completed} of {totalQuestions}
      </p>
      <div className="mt-3 h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-burgundy transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-slate-500">{percent}% complete</p>
    </aside>
  );
}

