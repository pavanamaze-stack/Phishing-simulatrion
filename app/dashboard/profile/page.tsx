"use client";

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { DashboardLayout } from "@/components/DashboardLayout";
import { ProfileSummary } from "@/components/ProfileSummary";
import { ProfileForm } from "@/components/ProfileForm";

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        <div className="space-y-6">
          <section>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Profile
            </h1>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              View and update your personal details. These settings apply across
              your CyberSecure dashboard.
            </p>
          </section>

          <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
            {/* Left column: summary */}
            <div>
              <ProfileSummary />
            </div>

            {/* Right column: form */}
            <div>
              <ProfileForm />
            </div>
          </section>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}

