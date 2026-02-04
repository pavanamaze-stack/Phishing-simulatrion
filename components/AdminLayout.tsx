"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";

type AdminLayoutProps = {
  children: React.ReactNode;
};

const adminSidebarItems = [
  { label: "Dashboard Overview", key: "overview", href: "/admin#overview" },
  { label: "Video Management", key: "videos", href: "/admin#videos" },
  { label: "Course Management", key: "courses", href: "/admin#courses" },
  { label: "User Analytics", key: "analytics", href: "/admin/analytics" }
];

export function AdminLayout({ children }: AdminLayoutProps) {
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
        <aside className="hidden w-60 shrink-0 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 shadow-sm sm:block">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Admin Panel
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Signed in as{" "}
              <span className="font-semibold text-slate-900">
                {user?.name ?? "Admin"}
              </span>
            </p>
          </div>
          <nav className="space-y-1 text-sm">
            {adminSidebarItems.map((item) => {
              const isActive =
                (item.href === "/admin" && pathname === "/admin") ||
                (item.href === "/admin/analytics" &&
                  pathname === "/admin/analytics");
              const isRouteLink = item.href.startsWith("/admin");
              const content = (
                <span className="flex w-full items-center justify-between">
                  <span>{item.label}</span>
                </span>
              );
              if (isRouteLink && (item.key === "overview" || item.key === "analytics")) {
                const target =
                  item.key === "overview" ? "/admin" : "/admin/analytics";
                return (
                  <Link
                    key={item.key}
                    href={target}
                    className={`flex items-center rounded-xl px-3 py-2 transition ${
                      isActive
                        ? "bg-burgundy text-white shadow-sm"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {content}
                  </Link>
                );
              }
              return (
                <a
                  key={item.key}
                  href={item.href}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-slate-700 transition hover:bg-slate-100"
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <Link
              href="/dashboard"
              className="mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-slate-700 transition hover:bg-slate-100"
            >
              <span>User Dashboard</span>
            </Link>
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
          {/* Mobile top bar */}
          <div className="mb-4 flex items-center justify-between sm:hidden">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Admin Panel
              </p>
              <p className="text-xs text-slate-500">
                {user?.email ?? "admin@organization.example"}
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

