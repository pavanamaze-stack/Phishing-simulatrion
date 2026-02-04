"use client";

import { FormEvent, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { InputField } from "./InputField";
import { PrimaryButton } from "./PrimaryButton";
import { useNotifications } from "./NotificationContext";

type ProfileFormProps = {
  onSaved?: () => void;
};

type ProfileErrors = {
  name?: string;
  email?: string;
};

export function ProfileForm({ onSaved }: ProfileFormProps) {
  const { user, updateUser } = useAuth();
  const { notifySuccess, notifyInfo } = useNotifications();
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
  }, [user?.name, user?.email]);

  const validate = (): ProfileErrors => {
    const next: ProfileErrors = {};
    if (!name.trim()) {
      next.name = "Full name is required.";
    }
    if (!email.trim()) {
      next.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    setShowSuccess(false);

    if (Object.keys(validation).length === 0) {
      updateUser({
        name: name.trim(),
        email: email.trim()
      });
      // password is ignored for now (future backend integration)
      setShowSuccess(true);
      notifySuccess("Profile updated successfully.");
      if (onSaved) onSaved();
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleCancel = () => {
    setName(user?.name ?? "");
    setEmail(user?.email ?? "");
    setPassword("");
    setErrors({});
    setShowSuccess(false);
    notifyInfo("Profile changes discarded.");
  };

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft">
      <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
        Edit Profile
      </h2>
      <p className="mt-1 text-xs text-slate-500 sm:text-sm">
        Update your personal details. These settings help us personalize your
        CyberSecure experience.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 space-y-4"
      >
        <InputField
          label="Full name"
          name="profile-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={errors.name}
        />
        <InputField
          label="Email address"
          name="profile-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <InputField
          label="Password (optional)"
          name="profile-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Leave blank to keep current password"
        />

        {showSuccess && (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs text-emerald-700 sm:text-sm">
            Profile updated successfully (mock). Your changes are now reflected
            across the dashboard.
          </div>
        )}

        <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-burgundy hover:text-burgundy"
          >
            Cancel
          </button>
          <PrimaryButton
            type="submit"
            className="sm:min-w-[130px]"
          >
            Save Changes
          </PrimaryButton>
        </div>
      </form>
    </section>
  );
}

