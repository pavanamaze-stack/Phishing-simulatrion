"use client";

import { useMemo, useState } from "react";

type UserReport = {
  id: string;
  name: string;
  email: string;
  coursesCompleted: number;
  riskScore: number;
  lastAssessment: string;
};

type SortKey = "name" | "email" | "coursesCompleted" | "riskScore" | "lastAssessment";
type SortDirection = "asc" | "desc";

type UserReportTableProps = {
  rows: UserReport[];
};

export function UserReportTable({ rows }: UserReportTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const sortedRows = useMemo(() => {
    const sorted = [...rows].sort((a, b) => {
      const dir = sortDirection === "asc" ? 1 : -1;
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") {
        return (av - bv) * dir;
      }
      return String(av).localeCompare(String(bv)) * dir;
    });
    return sorted;
  }, [rows, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageRows = sortedRows.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSort = (key: SortKey) => {
    setPage(1);
    if (key === sortKey) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const SortHeader = ({
    label,
    columnKey
  }: {
    label: string;
    columnKey: SortKey;
  }) => {
    const active = sortKey === columnKey;
    const arrow = !active ? "⇅" : sortDirection === "asc" ? "↑" : "↓";
    return (
      <button
        type="button"
        onClick={() => handleSort(columnKey)}
        className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wide ${
          active ? "text-burgundy" : "text-slate-500"
        }`}
      >
        <span>{label}</span>
        <span className="text-[10px]">{arrow}</span>
      </button>
    );
  };

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 sm:text-base">
            User Activity Reports
          </h3>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Export-ready snapshot of learner engagement, risk, and completion.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            // Placeholder for real CSV download
            alert("CSV download placeholder – wire to backend export later.");
          }}
          className="inline-flex items-center rounded-full bg-burgundy px-4 py-1.5 text-xs font-semibold text-white shadow-soft transition hover:bg-burgundy/90 sm:text-sm"
        >
          Download CSV
        </button>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left">
                <SortHeader
                  label="User Name"
                  columnKey="name"
                />
              </th>
              <th className="px-4 py-2 text-left">
                <SortHeader
                  label="Email"
                  columnKey="email"
                />
              </th>
              <th className="px-4 py-2 text-left">
                <SortHeader
                  label="Courses Completed"
                  columnKey="coursesCompleted"
                />
              </th>
              <th className="px-4 py-2 text-left">
                <SortHeader
                  label="Risk Score"
                  columnKey="riskScore"
                />
              </th>
              <th className="px-4 py-2 text-left">
                <SortHeader
                  label="Last Assessment"
                  columnKey="lastAssessment"
                />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {pageRows.map((row) => (
              <tr
                key={row.id}
                className="hover:bg-slate-50/80"
              >
                <td className="px-4 py-2 text-slate-900">{row.name}</td>
                <td className="px-4 py-2 text-slate-600">{row.email}</td>
                <td className="px-4 py-2 text-slate-700">
                  {row.coursesCompleted}
                </td>
                <td className="px-4 py-2 text-slate-700">
                  {row.riskScore}%
                </td>
                <td className="px-4 py-2 text-slate-600">{row.lastAssessment}</td>
              </tr>
            ))}
            {pageRows.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-4 text-center text-sm text-slate-500"
                >
                  No user activity data yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <p>
          Page {currentPage} of {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className={`rounded-full border px-3 py-1 font-semibold transition ${
              currentPage === 1
                ? "cursor-not-allowed border-slate-100 text-slate-300"
                : "border-slate-200 text-slate-700 hover:border-burgundy hover:text-burgundy"
            }`}
          >
            Previous
          </button>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className={`rounded-full border px-3 py-1 font-semibold transition ${
              currentPage === totalPages
                ? "cursor-not-allowed border-slate-100 text-slate-300"
                : "border-slate-200 text-slate-700 hover:border-burgundy hover:text-burgundy"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}

