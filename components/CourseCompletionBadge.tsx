"use client";

import type { LearnerCourseStatus } from "./CoursesContext";

type CourseCompletionBadgeProps = {
  status: LearnerCourseStatus;
};

export function CourseCompletionBadge({ status }: CourseCompletionBadgeProps) {
  const isCompleted = status === "completed";
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
        isCompleted
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {isCompleted ? "Completed" : "In Progress"}
    </span>
  );
}

