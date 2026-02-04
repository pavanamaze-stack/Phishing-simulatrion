"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import { DashboardCard } from "@/components/DashboardCard";
import { useAuth } from "@/components/AuthContext";
import { useCourses } from "@/components/CoursesContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const displayName = user?.name || "Security Leader";
  const { courses } = useCourses();

  const totalCourses = courses.length;
  const completedCourses = courses.filter(
    (course) => course.status === "completed"
  ).length;
  const inProgressCourses = totalCourses - completedCourses;
  const averageCompletion =
    totalCourses === 0
      ? 0
      : Math.round(
          courses.reduce((sum, course) => {
            if (!course.videos.length) return sum;
            const avg =
              course.videos.reduce((s, v) => s + v.progressPercent, 0) /
              course.videos.length;
            return sum + avg;
          }, 0) / totalCourses
        );

  const recentCourses = courses.slice(0, 3);

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Top welcome section */}
          <section>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome back, {displayName}
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Here&apos;s your cybersecurity overview. Track risk, training, and
              engagement at a glance.
            </p>
          </section>

          {/* Stats cards */}
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <DashboardCard
              title="Risk Score"
              value="72%"
              subtitle="Organization-wide risk score"
            >
              Trending upward this quarter with reduced phishing susceptibility.
            </DashboardCard>
            <DashboardCard
              title="Courses Enrolled"
              value={totalCourses.toString()}
              subtitle="Active learning paths"
            >
              {inProgressCourses} in progress · {completedCourses} completed
            </DashboardCard>
            <DashboardCard
              title="Courses Completed"
              subtitle="Completion across all users"
            >
              <div className="mt-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{averageCompletion}% complete</span>
                  <span>Target: 80%</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-burgundy"
                    style={{ width: `${averageCompletion}%` }}
                  />
                </div>
              </div>
            </DashboardCard>
            <DashboardCard
              title="Last Assessment"
              value="Sep 12"
              subtitle="Organization assessment date"
            >
              Schedule your next assessment to keep insights up to date.
            </DashboardCard>
          </section>

          <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            {/* Recent courses */}
            <section aria-label="Recent courses">
              <h2 className="text-lg font-semibold text-slate-900">
                Recent Courses
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Continue where you left off to keep your teams ready for the
                latest threats.
              </p>

              <div className="mt-4 space-y-3">
                {recentCourses.map((course) => {
                  const totalVideos = course.videos.length;
                  const avgProgress =
                    totalVideos === 0
                      ? 0
                      : Math.round(
                          course.videos.reduce(
                            (sum, v) => sum + v.progressPercent,
                            0
                          ) / totalVideos
                        );
                  return (
                  <article
                    key={course.id}
                    className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
                  >
                    <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      {course.description}
                    </p>
                    <div className="mt-3">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{avgProgress}% complete</span>
                      </div>
                      <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                        <div
                          className="h-2 rounded-full bg-burgundy"
                          style={{ width: `${avgProgress}%` }}
                        />
                      </div>
                    </div>
                    <div className="mt-3 flex justify-end">
                      <button className="inline-flex items-center rounded-full bg-burgundy px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-burgundy/90">
                        Continue
                      </button>
                    </div>
                  </article>
                  );
                })}
              </div>
            </section>

            {/* Profile preview */}
            <aside
              aria-label="Profile preview"
              className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 shadow-sm sm:p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-burgundy">
                Profile
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900 sm:text-base">
                {user?.name ?? "Security Owner"}
              </p>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {user?.email ?? "user@organization.example"}
              </p>
              <p className="mt-4 text-xs text-slate-500 sm:text-sm">
                Manage access, notification preferences, and personal details
                from your profile.
              </p>
              <button className="mt-4 inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-burgundy shadow-sm transition hover:bg-slate-100">
                Edit Profile
              </button>
            </aside>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

