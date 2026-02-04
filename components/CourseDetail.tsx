"use client";

import { useMemo, useState } from "react";
import type { LearnerCourse } from "./CoursesContext";
import { VideoPlayer } from "./VideoPlayer";
import { CourseProgressBar } from "./CourseProgressBar";
import { CourseCompletionBadge } from "./CourseCompletionBadge";
import { useNotifications } from "./NotificationContext";

type CourseDetailProps = {
  course: LearnerCourse;
  onMarkVideoCompleted: (videoId: string) => void;
};

export function CourseDetail({
  course,
  onMarkVideoCompleted
}: CourseDetailProps) {
  const [currentVideoId, setCurrentVideoId] = useState(
    course.videos[0]?.id ?? ""
  );
  const { notifySuccess } = useNotifications();

  const currentVideo =
    course.videos.find((v) => v.id === currentVideoId) ?? course.videos[0];

  const totalVideos = course.videos.length;
  const completedVideos = course.videos.filter((v) => v.completed).length;
  const averageProgress = useMemo(() => {
    if (totalVideos === 0) return 0;
    return Math.round(
      course.videos.reduce((sum, v) => sum + v.progressPercent, 0) /
        totalVideos
    );
  }, [course.videos, totalVideos]);

  if (!currentVideo) {
    return null;
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-burgundy">
            Course Detail
          </p>
          <h2 className="text-lg font-semibold text-slate-900 sm:text-xl">
            {course.title}
          </h2>
        </div>
        <CourseCompletionBadge status={course.status} />
      </div>

      <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-xs text-slate-600 sm:text-sm">
        <p>{course.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <span>
            {completedVideos}/{totalVideos} videos completed
          </span>
          <CourseProgressBar percent={averageProgress} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1.1fr)]">
        <VideoPlayer
          video={currentVideo}
          onMarkCompleted={() => {
            onMarkVideoCompleted(currentVideo.id);
            notifySuccess("Course video marked as completed.");
          }}
        />

        <aside className="space-y-2 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Course Videos
          </p>
          <div className="mt-1 space-y-1.5">
            {course.videos.map((video) => {
              const active = video.id === currentVideo.id;
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setCurrentVideoId(video.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition sm:text-sm ${
                    active
                      ? "bg-burgundy text-white shadow-sm"
                      : "bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="flex-1 truncate">{video.title}</span>
                  <span className="ml-3 flex items-center gap-1 text-[11px]">
                    {video.completed && (
                      <span
                        aria-hidden
                        className="inline-flex h-3 w-3 items-center justify-center rounded-full bg-emerald-500 text-[9px] text-white"
                      >
                        ✓
                      </span>
                    )}
                    <span
                      className={
                        active ? "text-white/80" : "text-slate-500"
                      }
                    >
                      {video.durationMinutes} min
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}

