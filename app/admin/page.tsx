"use client";

import { useState } from "react";
import { AdminRoute } from "@/components/AdminRoute";
import { AdminLayout } from "@/components/AdminLayout";
import {
  Video,
  Course,
  VideoTable,
  CourseTable
} from "@/components/AdminTables";
import {
  UploadVideoForm,
  CreateCourseForm
} from "@/components/AdminForms";
import {
  AnalyticsCards,
  SimpleBarChart
} from "@/components/AdminAnalytics";
import { DashboardCard } from "@/components/DashboardCard";

const initialVideos: Video[] = [
  {
    id: "v1",
    title: "Phishing Simulation 101",
    description: "Introductory scenario for common phishing techniques.",
    category: "Phishing",
    course: "Phishing Awareness Program",
    status: "active"
  },
  {
    id: "v2",
    title: "Secure Password Practices",
    description: "Best practices for password hygiene and MFA.",
    category: "Identity",
    course: "Password & Identity Management",
    status: "active"
  }
];

const initialCourses: Course[] = [
  {
    id: "c1",
    title: "Phishing Awareness Program",
    description: "End-user training for email-based threats.",
    videos: ["v1"],
    status: "active"
  },
  {
    id: "c2",
    title: "Password & Identity Management",
    description: "Core guidance for account security.",
    videos: ["v2"],
    status: "inactive"
  }
];

export default function AdminPage() {
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  const addVideo = (video: Omit<Video, "id" | "status">) => {
    const id = `v-${Date.now()}`;
    setVideos((prev) => [
      ...prev,
      {
        ...video,
        id,
        status: "active"
      }
    ]);
  };

  const toggleVideoStatus = (id: string) => {
    setVideos((prev) =>
      prev.map((video) =>
        video.id === id
          ? {
              ...video,
              status: video.status === "active" ? "inactive" : "active"
            }
          : video
      )
    );
  };

  const deleteVideo = (id: string) => {
    if (!window.confirm("Delete this video? This cannot be undone.")) return;
    setVideos((prev) => prev.filter((video) => video.id !== id));
    setCourses((prev) =>
      prev.map((course) => ({
        ...course,
        videos: course.videos.filter((vId) => vId !== id)
      }))
    );
  };

  const addCourse = (course: Omit<Course, "id" | "status">) => {
    const id = `c-${Date.now()}`;
    setCourses((prev) => [
      ...prev,
      {
        ...course,
        id,
        status: "active"
      }
    ]);
  };

  const toggleCourseStatus = (id: string) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? {
              ...course,
              status: course.status === "active" ? "inactive" : "active"
            }
          : course
      )
    );
  };

  const deleteCourse = (id: string) => {
    if (!window.confirm("Delete this course? This cannot be undone.")) return;
    setCourses((prev) => prev.filter((course) => course.id !== id));
  };

  // Mock analytics numbers
  const totalUsers = 1842;
  const activeUsers = 1360;
  const coursesCompleted = 912;
  const averageRiskScore = 78;

  return (
    <AdminRoute>
      <AdminLayout>
        <div className="space-y-8">
          {/* Overview */}
          <section id="overview">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Admin Overview
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Manage training content and monitor how your organization engages
              with cybersecurity programs.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <DashboardCard
                title="Active Videos"
                value={videos.filter((v) => v.status === "active").length.toString()}
              />
              <DashboardCard
                title="Active Courses"
                value={courses.filter((c) => c.status === "active").length.toString()}
              />
              <DashboardCard
                title="Inactive Assets"
                value={(
                  videos.filter((v) => v.status === "inactive").length +
                  courses.filter((c) => c.status === "inactive").length
                ).toString()}
              />
              <DashboardCard
                title="Total Content Items"
                value={(videos.length + courses.length).toString()}
              />
            </div>
          </section>

          {/* Video Management */}
          <section
            id="videos"
            aria-labelledby="videos-heading"
            className="space-y-4"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="videos-heading"
                  className="text-lg font-semibold text-slate-900"
                >
                  Video Management
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Upload, organize, and activate the videos that power your
                  awareness training.
                </p>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)]">
              <UploadVideoForm
                courses={courses}
                onCreate={addVideo}
              />
              <VideoTable
                videos={videos}
                onToggleStatus={toggleVideoStatus}
                onDelete={deleteVideo}
              />
            </div>
          </section>

          {/* Course Management */}
          <section
            id="courses"
            aria-labelledby="courses-heading"
            className="space-y-4"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="courses-heading"
                  className="text-lg font-semibold text-slate-900"
                >
                  Course Management
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Create structured learning paths and keep course catalogs
                  aligned with emerging threats.
                </p>
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.5fr)]">
              <CreateCourseForm
                availableVideos={videos}
                onCreate={addCourse}
              />
              <CourseTable
                courses={courses}
                onToggleStatus={toggleCourseStatus}
                onDelete={deleteCourse}
              />
            </div>
          </section>

          {/* Analytics */}
          <section
            id="analytics"
            aria-labelledby="analytics-heading"
            className="space-y-5"
          >
            <div>
              <h2
                id="analytics-heading"
                className="text-lg font-semibold text-slate-900"
              >
                User Analytics
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Track adoption and performance of your cybersecurity training
                across users and courses.
              </p>
            </div>

            <AnalyticsCards
              totalUsers={totalUsers}
              activeUsers={activeUsers}
              coursesCompleted={coursesCompleted}
              averageRiskScore={averageRiskScore}
            />

            <div className="grid gap-5 lg:grid-cols-3">
              <SimpleBarChart
                title="Course Completion Rates"
                labels={["Phishing", "Identity", "Remote Work"]}
                values={[82, 68, 54]}
              />
              <SimpleBarChart
                title="Risk Score Distribution"
                labels={["Low", "Medium", "High"]}
                values={[48, 34, 18]}
              />
              <SimpleBarChart
                title="Engagement Over Time"
                labels={["Jan", "Feb", "Mar"]}
                values={[62, 74, 81]}
              />
            </div>
          </section>
        </div>
      </AdminLayout>
    </AdminRoute>
  );
}

