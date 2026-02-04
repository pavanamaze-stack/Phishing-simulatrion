"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode
} from "react";

export type LearnerVideo = {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  completed: boolean;
  progressPercent: number; // 0-100
};

export type LearnerCourseStatus = "in-progress" | "completed";

export type LearnerCourse = {
  id: string;
  title: string;
  description: string;
  status: LearnerCourseStatus;
  videos: LearnerVideo[];
};

type CoursesContextValue = {
  courses: LearnerCourse[];
  updateVideoProgress: (
    courseId: string,
    videoId: string,
    progressPercent: number
  ) => void;
  markVideoCompleted: (courseId: string, videoId: string) => void;
};

const CoursesContext = createContext<CoursesContextValue | undefined>(
  undefined
);

const initialCourses: LearnerCourse[] = [
  {
    id: "course-phishing",
    title: "Phishing Awareness Fundamentals",
    description:
      "Recognize, report, and reduce the impact of phishing attacks across your organization.",
    status: "in-progress",
    videos: [
      {
        id: "vid-phish-1",
        title: "Introduction to Phishing",
        description: "Common attack patterns and real-world examples.",
        durationMinutes: 8,
        completed: true,
        progressPercent: 100
      },
      {
        id: "vid-phish-2",
        title: "Spotting Suspicious Emails",
        description: "Visual cues and behaviors that indicate potential risk.",
        durationMinutes: 12,
        completed: false,
        progressPercent: 40
      }
    ]
  },
  {
    id: "course-remote-work",
    title: "Secure Remote Work Practices",
    description:
      "Keep devices and data safe while working from home or on the go.",
    status: "in-progress",
    videos: [
      {
        id: "vid-remote-1",
        title: "Securing Home Networks",
        description: "Wi‑Fi configuration, router hygiene, and guest networks.",
        durationMinutes: 10,
        completed: false,
        progressPercent: 20
      },
      {
        id: "vid-remote-2",
        title: "Working Safely from Public Spaces",
        description: "VPN usage, screen privacy, and physical safeguards.",
        durationMinutes: 9,
        completed: false,
        progressPercent: 0
      }
    ]
  },
  {
    id: "course-passwords",
    title: "Password & Identity Management",
    description:
      "Strengthen account security with modern password and identity best practices.",
    status: "completed",
    videos: [
      {
        id: "vid-pass-1",
        title: "Building Strong Passwords",
        description: "Passphrases, managers, and avoiding re-use.",
        durationMinutes: 7,
        completed: true,
        progressPercent: 100
      },
      {
        id: "vid-pass-2",
        title: "Multi-Factor Authentication",
        description: "How MFA reduces account takeover risk.",
        durationMinutes: 6,
        completed: true,
        progressPercent: 100
      }
    ]
  }
];

function recalcCourseStatus(course: LearnerCourse): LearnerCourse {
  const allCompleted = course.videos.every((v) => v.completed);
  return {
    ...course,
    status: allCompleted ? "completed" : "in-progress"
  };
}

export function CoursesProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<LearnerCourse[]>(initialCourses);

  const updateVideoProgress = useCallback(
    (courseId: string, videoId: string, progressPercent: number) => {
      setCourses((prev) =>
        prev.map((course) => {
          if (course.id !== courseId) return course;
          const updatedVideos = course.videos.map((video) => {
            if (video.id !== videoId) return video;
            const clamped = Math.max(0, Math.min(100, progressPercent));
            return {
              ...video,
              progressPercent: clamped,
              completed: clamped === 100 || video.completed
            };
          });
          return recalcCourseStatus({ ...course, videos: updatedVideos });
        })
      );
    },
    []
  );

  const markVideoCompleted = useCallback(
    (courseId: string, videoId: string) => {
      updateVideoProgress(courseId, videoId, 100);
    },
    [updateVideoProgress]
  );

  const value: CoursesContextValue = {
    courses,
    updateVideoProgress,
    markVideoCompleted
  };

  return (
    <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>
  );
}

export function useCourses() {
  const ctx = useContext(CoursesContext);
  if (!ctx) {
    throw new Error("useCourses must be used within a CoursesProvider");
  }
  return ctx;
}

