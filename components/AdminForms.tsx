"use client";

import { FormEvent, useState } from "react";
import { InputField } from "./InputField";
import { PrimaryButton } from "./PrimaryButton";
import type { Course, Video } from "./AdminTables";
import { useNotifications } from "./NotificationContext";

type UploadVideoFormProps = {
  courses: Course[];
  onCreate: (video: Omit<Video, "id" | "status">) => void;
};

export function UploadVideoForm({ courses, onCreate }: UploadVideoFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [course, setCourse] = useState("");
  const [errors, setErrors] = useState<{ title?: string; category?: string }>(
    {}
  );
  const { notifySuccess, notifyError } = useNotifications();

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!title.trim()) nextErrors.title = "Title is required.";
    if (!category.trim()) nextErrors.category = "Category is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notifyError("Failed to add video. Please fill in the required fields.");
      return;
    }

    onCreate({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      course: course || "Unassigned"
    });
    notifySuccess("Video added to the training library.");
    setTitle("");
    setDescription("");
    setCategory("");
    setCourse("");
  };

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
        Upload New Video (Mock)
      </h2>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Define metadata for a new training video. File upload is simulated and
        can be wired to storage later.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-4 space-y-4"
      >
        <InputField
          label="Title"
          name="video-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />
        <div>
          <label
            htmlFor="video-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="video-description"
            className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-burgundy focus:ring-2 focus:ring-burgundy focus:ring-offset-1 focus:ring-offset-white"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <InputField
          label="Category"
          name="video-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          error={errors.category}
        />
        <div>
          <label
            htmlFor="video-course"
            className="block text-sm font-medium text-slate-700"
          >
            Assign to Course
          </label>
          <select
            id="video-course"
            className="mt-1 block w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-burgundy focus:ring-2 focus:ring-burgundy focus:ring-offset-1 focus:ring-offset-white"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <option value="">Unassigned</option>
            {courses.map((c) => (
              <option
                key={c.id}
                value={c.title}
              >
                {c.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Video file (mock)
          </label>
          <div className="mt-1 flex items-center justify-between rounded-xl border border-dashed border-slate-300 px-3 py-2.5 text-xs text-slate-500 sm:text-sm">
            <span>No file selected (mock only)</span>
            <button
              type="button"
              className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-burgundy hover:text-burgundy"
            >
              Choose File
            </button>
          </div>
        </div>
        <div className="pt-1">
          <PrimaryButton type="submit">Add Video</PrimaryButton>
        </div>
      </form>
    </section>
  );
}

type CreateCourseFormProps = {
  availableVideos: Video[];
  onCreate: (course: Omit<Course, "id" | "status">) => void;
};

export function CreateCourseForm({
  availableVideos,
  onCreate
}: CreateCourseFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedVideos, setSelectedVideos] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ title?: string }>({});
  const { notifySuccess, notifyError, notifyInfo } = useNotifications();

  const toggleVideo = (id: string) => {
    setSelectedVideos((prev) =>
      prev.includes(id) ? prev.filter((vid) => vid !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!title.trim()) nextErrors.title = "Title is required.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notifyError("Failed to create course. Please provide a title.");
      return;
    }

    onCreate({
      title: title.trim(),
      description: description.trim(),
      videos: selectedVideos
    });
    notifySuccess("Course created successfully.");
    notifyInfo("New course available to users in the catalog.");
    setTitle("");
    setDescription("");
    setSelectedVideos([]);
  };

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
        Create New Course
      </h2>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Combine videos into curated learning paths tailored to your audience.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-4 space-y-4"
      >
        <InputField
          label="Title"
          name="course-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
        />
        <div>
          <label
            htmlFor="course-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description
          </label>
          <textarea
            id="course-description"
            className="mt-1 block w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:border-burgundy focus:ring-2 focus:ring-burgundy focus:ring-offset-1 focus:ring-offset-white"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <p className="text-sm font-medium text-slate-700">
            Add videos to course
          </p>
          <div className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50/60 p-2">
            {availableVideos.length === 0 && (
              <p className="text-xs text-slate-500">
                No videos available yet. Create videos first, then attach them
                here.
              </p>
            )}
            {availableVideos.map((video) => {
              const checked = selectedVideos.includes(video.id);
              return (
                <label
                  key={video.id}
                  className="flex cursor-pointer items-start gap-2 rounded-lg px-2 py-1 text-xs text-slate-700 transition hover:bg-slate-100"
                >
                  <input
                    type="checkbox"
                    className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-burgundy focus:ring-burgundy"
                    checked={checked}
                    onChange={() => toggleVideo(video.id)}
                  />
                  <span>
                    <span className="font-semibold">{video.title}</span>
                    {video.category && (
                      <span className="ml-1 text-slate-500">
                        · {video.category}
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
        <div className="pt-1">
          <PrimaryButton type="submit">Create Course</PrimaryButton>
        </div>
      </form>
    </section>
  );
}

