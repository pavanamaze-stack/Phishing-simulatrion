"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "./AuthContext";
import { useTheme } from "./ThemeContext";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "Courses", href: "/#courses" },
  { label: "About", href: "/#about" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { isAuthenticated, user, logout } = useAuth();
  const isAdmin = user?.role === "admin";
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-burgundy text-white shadow-soft transition-theme dark:shadow-none">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8"
      >
        {/* Left - Logo */}
        <Link
          href="/#home"
          className="text-lg font-semibold tracking-tight sm:text-xl"
          aria-label="CyberSecure home"
        >
          CyberSecure
        </Link>

        {/* Center - Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right - Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="mr-1 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/40 text-xs font-semibold text-white/90 transition hover:border-white hover:bg-white/10"
          >
            {theme === "dark" ? "☀" : "🌙"}
          </button>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                    pathname === "/admin"
                      ? "border-white bg-white/10 text-white"
                      : "border-white/60 text-white hover:border-white hover:bg-white/10"
                  }`}
                >
                  Admin Panel
                </Link>
              )}
              <Link
                href="/dashboard"
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  pathname.startsWith("/dashboard")
                    ? "border-white bg-white/10 text-white"
                    : "border-white/60 text-white hover:border-white hover:bg-white/10"
                }`}
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-burgundy shadow-sm transition hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                  pathname === "/login"
                    ? "border-white bg-white/10 text-white"
                    : "border-white/60 text-white hover:border-white hover:bg-white/10"
                }`}
              >
                Login
              </Link>
              <Link
                href="/register"
                className={`rounded-full px-4 py-1.5 text-sm font-semibold shadow-sm transition ${
                  pathname === "/register"
                    ? "bg-slate-100 text-burgundy"
                    : "bg-white text-burgundy hover:bg-slate-100"
                }`}
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/40 p-1.5 text-white hover:bg-white/10 md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="flex h-5 w-5 flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-white transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-opacity ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-full bg-white transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-burgundy/95 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-white/90 transition hover:text-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex gap-3">
              {isAuthenticated ? (
                <>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      className={`flex-1 rounded-full border px-4 py-2 text-sm font-medium transition ${
                        pathname === "/admin"
                          ? "border-white bg-white/10 text-white"
                          : "border-white/60 text-white hover:border-white hover:bg-white/10"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      Admin Panel
                    </Link>
                  )}
                  <Link
                    href="/dashboard"
                    className={`flex-1 rounded-full border px-4 py-2 text-sm font-medium transition ${
                      pathname.startsWith("/dashboard")
                        ? "border-white bg-white/10 text-white"
                        : "border-white/60 text-white hover:border-white hover:bg-white/10"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="flex-1 rounded-full bg-white px-4 py-2 text-sm font-semibold text-burgundy shadow-sm transition hover:bg-slate-100"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className={`flex-1 rounded-full border px-4 py-2 text-sm font-medium transition ${
                      pathname === "/login"
                        ? "border-white bg-white/10 text-white"
                        : "border-white/60 text-white hover:border-white hover:bg-white/10"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition ${
                      pathname === "/register"
                        ? "bg-slate-100 text-burgundy"
                        : "bg-white text-burgundy hover:bg-slate-100"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

