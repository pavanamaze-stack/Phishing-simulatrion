"use client";

import { useRouter } from "next/navigation";
import type { LearnerCourse } from "./CoursesContext";
import { CourseCompletionBadge } from "./CourseCompletionBadge";
import { CourseProgressBar } from "./CourseProgressBar";

type CourseCardProps = {
  course: LearnerCourse;
  onSelect?: (courseId: string) => void;
};

export function CourseCard({ course, onSelect }: CourseCardProps) {
  const router = useRouter();

  const totalVideos = course.videos.length;
  const completedVideos = course.videos.filter((v) => v.completed).length;
  const averageProgress =
    totalVideos === 0
      ? 0
      : Math.round(
          course.videos.reduce((sum, v) => sum + v.progressPercent, 0) /
            totalVideos
        );

  const handleClick = () => {
    if (onSelect) onSelect(course.id);
    // Staying on /dashboard/courses; nav handled by page state.
  };

  return (
    <article className="flex flex-col rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
            {course.title}
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {course.description}
          </p>
        </div>
        <CourseCompletionBadge status={course.status} />
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-slate-500 sm:text-xs">
        <span>
          {completedVideos}/{totalVideos} videos completed
        </span>
      </div>
      <div className="mt-2">
        <CourseProgressBar percent={averageProgress} />
      </div>
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex items-center rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-burgundy/90 sm:text-sm"
        >
          {course.status === "completed" ? "View" : "Continue"}
        </button>
      </div>
    </article>
  );
}

