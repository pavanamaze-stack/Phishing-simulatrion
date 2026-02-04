"use client";

import { useAuth } from "./AuthContext";

type ProfileSummaryProps = {
  onChangePassword?: () => void;
};

export function ProfileSummary({ onChangePassword }: ProfileSummaryProps) {
  const { user } = useAuth();
  const name = user?.name || "Security Owner";
  const email = user?.email || "user@organization.example";

  return (
    <aside className="space-y-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-burgundy/10 text-xl font-semibold text-burgundy">
            {name.charAt(0).toUpperCase()}
          </div>
          <button
            type="button"
            className="absolute bottom-0 right-0 h-6 w-6 rounded-full bg-white text-[10px] font-semibold text-burgundy shadow-sm ring-1 ring-slate-200"
          >
            ✎
          </button>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900 sm:text-base">
            {name}
          </p>
          <p className="text-xs text-slate-500 sm:text-sm">{email}</p>
        </div>
      </div>

      <div className="space-y-1 text-xs text-slate-500 sm:text-sm">
        <p>
          <span className="font-semibold text-slate-700">
            Account created:
          </span>{" "}
          <span>Jan 15, 2026</span>
        </p>
        <p>
          <span className="font-semibold text-slate-700">
            Role:
          </span>{" "}
          Security Owner
        </p>
      </div>

      <button
        type="button"
        onClick={onChangePassword}
        className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:border-burgundy hover:text-burgundy"
      >
        Change Password
      </button>
    </aside>
  );
}

