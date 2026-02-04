"use client";

export type VideoStatus = "active" | "inactive";

export type Video = {
  id: string;
  title: string;
  description: string;
  category: string;
  course: string;
  status: VideoStatus;
};

export type CourseStatus = "active" | "inactive";

export type Course = {
  id: string;
  title: string;
  description: string;
  videos: string[];
  status: CourseStatus;
};

type VideoTableProps = {
  videos: Video[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
};

export function VideoTable({
  videos,
  onToggleStatus,
  onDelete
}: VideoTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Title
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Category
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Course
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
              <th className="px-4 py-2 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {videos.map((video) => (
              <tr
                key={video.id}
                className="hover:bg-slate-50/80"
              >
                <td className="px-4 py-2 text-slate-900">{video.title}</td>
                <td className="px-4 py-2 text-slate-600">{video.category}</td>
                <td className="px-4 py-2 text-slate-600">{video.course}</td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                      video.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {video.status === "active" ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(video.id)}
                      className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-burgundy hover:text-burgundy"
                    >
                      {video.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(video.id)}
                      className="rounded-full border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {videos.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-4 text-center text-sm text-slate-500"
                >
                  No videos yet. Upload your first training asset to get
                  started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

type CourseTableProps = {
  courses: Course[];
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
};

export function CourseTable({
  courses,
  onToggleStatus,
  onDelete
}: CourseTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Title
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Videos
              </th>
              <th className="px-4 py-2 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
                Status
              </th>
              <th className="px-4 py-2 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {courses.map((course) => (
              <tr
                key={course.id}
                className="hover:bg-slate-50/80"
              >
                <td className="px-4 py-2 text-slate-900">{course.title}</td>
                <td className="px-4 py-2 text-slate-600">
                  {course.videos.length} video
                  {course.videos.length === 1 ? "" : "s"}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`inline-flex rounded-full px-2 py-0.5 text-xs font-semibold ${
                      course.status === "active"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {course.status === "active" ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-2 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(course.id)}
                      className="rounded-full border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-burgundy hover:text-burgundy"
                    >
                      {course.status === "active" ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(course.id)}
                      className="rounded-full border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:border-red-400 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {courses.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-4 text-center text-sm text-slate-500"
                >
                  No courses yet. Create your first course and attach training
                  content.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

