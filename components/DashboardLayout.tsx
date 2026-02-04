"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const sidebarItems = [
  { label: "Dashboard Overview", href: "/dashboard", key: "overview" },
  {
    label: "Risk Assessment",
    href: "/dashboard/risk-assessment",
    key: "risk"
  },
  { label: "Courses", href: "/dashboard/courses", key: "courses" },
  { label: "Profile", href: "/dashboard/profile", key: "profile" }
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Sidebar */}
        <aside className="hidden w-56 shrink-0 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 shadow-sm sm:block">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Overview
            </p>
          </div>
          <nav className="space-y-1 text-sm">
            {sidebarItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 transition ${
                    active
                      ? "bg-burgundy text-white shadow-sm"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-5 w-full rounded-full bg-white px-3 py-2 text-sm font-semibold text-burgundy shadow-sm transition hover:bg-slate-100"
          >
            Logout
          </button>
        </aside>

        {/* Content */}
        <div className="flex-1">
          {/* Mobile top bar / sidebar toggle substitute */}
          <div className="mb-4 flex items-center justify-between sm:hidden">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {user?.name ?? "User"}
              </p>
              <p className="text-xs text-slate-500">
                Dashboard overview
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-burgundy px-3 py-1.5 text-xs font-semibold text-white shadow-soft"
            >
              Logout
            </button>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}

