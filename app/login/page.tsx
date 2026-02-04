"use client";

import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthLayout } from "@/components/AuthLayout";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAuth } from "@/components/AuthContext";

type LoginErrors = {
  email?: string;
  password?: string;
  general?: string;
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      const redirect = searchParams.get("redirect");
      router.replace(redirect || "/dashboard");
    }
  }, [isAuthenticated, router, searchParams]);

  const validate = (): LoginErrors => {
    const newErrors: LoginErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(false);
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const trimmedEmail = email.trim();
      const role =
        trimmedEmail.toLowerCase().includes("admin") ? "admin" : "user";
      login({
        name: "Security Owner",
        email: trimmedEmail,
        role
      });
      setSubmitted(true);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to access your CyberSecure dashboard and continue strengthening your security posture."
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <InputField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2 text-slate-700">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-300 text-burgundy focus:ring-burgundy"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <button
            type="button"
            className="text-sm font-medium text-burgundy hover:text-burgundy/80"
          >
            Forgot password?
          </button>
        </div>

        {errors.general && (
          <p className="text-sm text-red-600">{errors.general}</p>
        )}

        <PrimaryButton
          type="submit"
          fullWidth
        >
          Login
        </PrimaryButton>

        {submitted && !errors.email && !errors.password && (
          <p className="text-xs text-emerald-600">
            Login successful (mock). The navbar now shows a &quot;Go to
            Dashboard&quot; button.
          </p>
        )}

        <p className="text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-burgundy hover:text-burgundy/80"
          >
            Register
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

