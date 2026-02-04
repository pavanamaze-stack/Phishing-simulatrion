"use client";

type CourseProgressBarProps = {
  percent: number;
};

export function CourseProgressBar({ percent }: CourseProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>{clamped}% complete</span>
      </div>
      <div className="mt-1.5 h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-burgundy transition-all"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}

