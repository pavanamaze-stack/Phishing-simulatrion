"use client";

type AnalyticsCardsProps = {
  totalUsers: number;
  activeUsers: number;
  coursesCompleted: number;
  averageRiskScore: number;
};

export function AnalyticsCards({
  totalUsers,
  activeUsers,
  coursesCompleted,
  averageRiskScore
}: AnalyticsCardsProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Total Users
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {totalUsers.toLocaleString()}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Active Users
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {activeUsers.toLocaleString()}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Courses Completed
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {coursesCompleted.toLocaleString()}
        </p>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Avg. Risk Score
        </p>
        <p className="mt-2 text-2xl font-semibold text-slate-900">
          {averageRiskScore}%
        </p>
      </div>
    </section>
  );
}

type SimpleBarChartProps = {
  title: string;
  labels: string[];
  values: number[];
  maxValue?: number;
};

export function SimpleBarChart({
  title,
  labels,
  values,
  maxValue
}: SimpleBarChartProps) {
  const safeMax = maxValue ?? Math.max(...values, 1);

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
        {title}
      </h3>
      <div className="mt-4 flex items-end gap-3 sm:gap-4">
        {values.map((value, index) => {
          const height = (value / safeMax) * 100;
          return (
            <div
              key={labels[index]}
              className="flex-1"
            >
              <div className="flex h-28 items-end justify-center rounded-full bg-slate-50">
                <div
                  className="w-3 rounded-full bg-burgundy transition-all"
                  style={{ height: `${height || 4}%` }}
                />
              </div>
              <p className="mt-2 text-center text-[11px] text-slate-600">
                {labels[index]}
              </p>
              <p className="mt-0.5 text-center text-[11px] font-semibold text-slate-900">
                {value}%
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

