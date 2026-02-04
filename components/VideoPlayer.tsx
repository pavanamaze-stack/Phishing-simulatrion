"use client";

import type { LearnerVideo } from "./CoursesContext";

type VideoPlayerProps = {
  video: LearnerVideo;
  onMarkCompleted: () => void;
};

export function VideoPlayer({ video, onMarkCompleted }: VideoPlayerProps) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="aspect-video w-full overflow-hidden rounded-xl bg-slate-900/90">
        {/* Mock player UI */}
        <div className="flex h-full w-full flex-col justify-between p-4 text-white">
          <div className="flex items-center justify-between text-xs text-white/70">
            <span>Training Video</span>
            <span>{video.durationMinutes} min</span>
          </div>
          <div>
            <div className="mb-2 h-1.5 w-full rounded-full bg-white/20">
              <div
                className="h-1.5 rounded-full bg-burgundy"
                style={{ width: `${video.progressPercent || 5}%` }}
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm"
                aria-label="Play or pause"
              >
                ▷
              </button>
              <span className="text-xs text-white/70">
                This is a mock player. In production, secure streaming would
                appear here.
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-1">
        <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
          {video.title}
        </h2>
        <p className="text-xs text-slate-600 sm:text-sm">{video.description}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-xs text-slate-600 sm:text-sm">
        <p>
          Progress:{" "}
          <span className="font-semibold">{video.progressPercent}%</span>
        </p>
        <button
          type="button"
          onClick={onMarkCompleted}
          className="inline-flex items-center rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-white shadow-soft transition hover:bg-burgundy/90"
        >
          Mark as Completed
        </button>
      </div>
    </section>
  );
}

