"use client";

type DashboardCardProps = {
  title: string;
  value?: string;
  subtitle?: string;
  children?: React.ReactNode;
};

export function DashboardCard({
  title,
  value,
  subtitle,
  children
}: DashboardCardProps) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-soft transition-theme hover:-translate-y-0.5 hover:shadow-lg sm:p-5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-soft-dark">
      <header className="mb-2 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 sm:text-base dark:text-slate-100">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {subtitle}
            </p>
          )}
        </div>
        {value && (
          <p className="text-sm font-semibold text-burgundy sm:text-lg">
            {value}
          </p>
        )}
      </header>
      {children && (
        <div className="mt-1 text-xs text-slate-600 sm:text-sm dark:text-slate-300">
          {children}
        </div>
      )}
    </article>
  );
}

