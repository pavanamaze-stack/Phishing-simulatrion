"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

type CourseCompletionDatum = {
  name: string;
  completion: number;
};

type RiskDistributionDatum = {
  name: string;
  value: number;
};

type EngagementDatum = {
  name: string;
  activeUsers: number;
};

type AdminChartsProps = {
  courseCompletion: CourseCompletionDatum[];
  riskDistribution: RiskDistributionDatum[];
  engagement: EngagementDatum[];
};

export function AdminCharts({
  courseCompletion,
  riskDistribution,
  engagement
}: AdminChartsProps) {
  return (
    <section className="grid gap-5 lg:grid-cols-3">
      {/* Course Completion Bar Chart */}
      <div
        className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
        aria-label="Course completion rates chart"
      >
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
          Course Completion Rates
        </h3>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Percentage of users who have completed each course.
        </p>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={courseCompletion}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} unit="%" />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="completion"
                name="Completion"
                fill="#800020"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Risk Score Pie Chart */}
      <div
        className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
        aria-label="User risk score distribution chart"
      >
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
          Risk Score Distribution
        </h3>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Breakdown of users by overall risk level.
        </p>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie
                data={riskDistribution}
                dataKey="value"
                nameKey="name"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
              >
                {riskDistribution.map((entry, index) => {
                  const colors = ["#10b981", "#f59e0b", "#ef4444"];
                  return (
                    <cell
                      // @ts-expect-error Recharts Cell is not strongly typed here
                      key={entry.name}
                      fill={colors[index % colors.length]}
                    />
                  );
                })}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Engagement Line Chart */}
      <div
        className="rounded-2xl border border-slate-100 bg-white p-4 shadow-soft"
        aria-label="User engagement chart"
      >
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
          User Engagement Over Time
        </h3>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Active users completing training each month.
        </p>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={engagement}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="activeUsers"
                name="Active Users"
                stroke="#800020"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

