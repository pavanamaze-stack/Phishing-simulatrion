"use client";

import { AdminRoute } from "@/components/AdminRoute";
import { AdminLayout } from "@/components/AdminLayout";
import { AdminOverviewCard } from "@/components/AdminOverviewCard";
import { AdminCharts } from "@/components\AdminCharts";
import { UserReportTable } from "@/components/UserReportTable";

const totalUsers = 1842;
const activeUsers = 1360;
const coursesCompleted = 912;
const averageRiskScore = 78;

const courseCompletionData = [
  { name: "Phishing", completion: 82 },
  { name: "Identity", completion: 68 },
  { name: "Remote Work", completion: 54 },
  { name: "Developers", completion: 61 }
];

const riskDistributionData = [
  { name: "Low", value: 48 },
  { name: "Medium", value: 34 },
  { name: "High", value: 18 }
];

const engagementData = [
  { name: "Jan", activeUsers: 620 },
  { name: "Feb", activeUsers: 710 },
  { name: "Mar", activeUsers: 815 },
  { name: "Apr", activeUsers: 780 }
];

const userReports = [
  {
    id: "u1",
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    coursesCompleted: 5,
    riskScore: 22,
    lastAssessment: "2026-01-12"
  },
  {
    id: "u2",
    name: "Priya Singh",
    email: "priya.singh@example.com",
    coursesCompleted: 3,
    riskScore: 37,
    lastAssessment: "2026-01-25"
  },
  {
    id: "u3",
    name: "Carlos Martinez",
    email: "carlos.martinez@example.com",
    coursesCompleted: 7,
    riskScore: 18,
    lastAssessment: "2026-01-05"
  },
  {
    id: "u4",
    name: "Emily Chen",
    email: "emily.chen@example.com",
    coursesCompleted: 2,
    riskScore: 49,
    lastAssessment: "2026-01-22"
  },
  {
    id: "u5",
    name: "Jordan Lee",
    email: "jordan.lee@example.com",
    coursesCompleted: 4,
    riskScore: 63,
    lastAssessment: "2026-01-18"
  },
  {
    id: "u6",
    name: "Samira Patel",
    email: "samira.patel@example.com",
    coursesCompleted: 6,
    riskScore: 29,
    lastAssessment: "2026-01-29"
  },
  {
    id: "u7",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    coursesCompleted: 1,
    riskScore: 71,
    lastAssessment: "2025-12-30"
  },
  {
    id: "u8",
    name: "Laura Gomez",
    email: "laura.gomez@example.com",
    coursesCompleted: 3,
    riskScore: 41,
    lastAssessment: "2026-01-10"
  }
];

export default function AdminAnalyticsPage() {
  return (
    <AdminRoute>
      <AdminLayout>
        <div className="space-y-8">
          <section>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Analytics &amp; Reports
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Get a clear overview of user progress, course completion, and risk
              posture across your organization.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AdminOverviewCard
              title="Total Users"
              value={totalUsers.toLocaleString()}
              subtitle="Provisioned across all workspaces"
            />
            <AdminOverviewCard
              title="Active Users"
              value={activeUsers.toLocaleString()}
              subtitle="Logged in or training in last 30 days"
            />
            <AdminOverviewCard
              title="Courses Completed"
              value={coursesCompleted.toLocaleString()}
              subtitle="Across all learning paths"
            />
            <AdminOverviewCard
              title="Average Risk Score"
              value={`${averageRiskScore}%`}
              subtitle="Lower is better"
            />
          </section>

          <AdminCharts
            courseCompletion={courseCompletionData}
            riskDistribution={riskDistributionData}
            engagement={engagementData}
          />

          <UserReportTable rows={userReports} />
        </div>
      </AdminLayout>
    </AdminRoute>
  );
}

