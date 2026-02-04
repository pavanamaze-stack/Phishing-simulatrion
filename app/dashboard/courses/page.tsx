"use client";

import { useState } from "react";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useCourses } from "@/components/CoursesContext";
import { CourseCard } from "@/components/CourseCard";
import { CourseDetail } from "@/components/CourseDetail";

export default function CoursesPage() {
  const { courses, markVideoCompleted } = useCourses();
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(
    courses[0]?.id ?? null
  );

  const selectedCourse =
    courses.find((course) => course.id === selectedCourseId) ??
    courses[0] ??
    null;

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
  };

  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <section>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Your Courses
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Continue learning and track your progress across CyberSecure&apos;s
              training catalog.
            </p>
          </section>

          <section className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)]">
            {/* Course list */}
            <div className="space-y-3">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className={
                    selectedCourse?.id === course.id
                      ? "ring-1 ring-burgundy/40 rounded-2xl"
                      : ""
                  }
                >
                  <CourseCard
                    course={course}
                    onSelect={handleSelectCourse}
                  />
                </div>
              ))}
            </div>

            {/* Course detail */}
            {selectedCourse && (
              <CourseDetail
                course={selectedCourse}
                onMarkVideoCompleted={(videoId) =>
                  markVideoCompleted(selectedCourse.id, videoId)
                }
              />
            )}
          </section>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

