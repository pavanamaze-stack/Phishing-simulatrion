"use client";

type CategoryBadgeProps = {
  label: string;
};

export function CategoryBadge({ label }: CategoryBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-burgundy/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-burgundy">
      <span className="h-1.5 w-1.5 rounded-full bg-burgundy" />
      {label}
    </span>
  );
}

