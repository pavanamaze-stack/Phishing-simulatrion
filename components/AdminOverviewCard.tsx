"use client";

type AdminOverviewCardProps = {
  title: string;
  value: string;
  subtitle?: string;
};

export function AdminOverviewCard({
  title,
  value,
  subtitle
}: AdminOverviewCardProps) {
  return (
    <article className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {title}
      </p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
      {subtitle && (
        <p className="mt-1 text-xs text-slate-500">
          {subtitle}
        </p>
      )}
    </article>
  );
}

