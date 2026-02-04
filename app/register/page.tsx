"use client";

import { FormEvent, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/AuthLayout";
import { InputField } from "@/components/InputField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { useAuth } from "@/components/AuthContext";

type RegisterErrors = {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
};

function getPasswordStrength(password: string): "weak" | "medium" | "strong" {
  if (password.length < 8) return "weak";
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^\w\s]/.test(password);
  const hasUpper = /[A-Z]/.test(password);

  if (password.length >= 12 && hasNumber && hasSymbol && hasUpper) {
    return "strong";
  }
  return "medium";
}

export default function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, router]);

  const validate = (): RegisterErrors => {
    const newErrors: RegisterErrors = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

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

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!acceptTerms) {
      newErrors.terms = "You must accept the terms to create an account.";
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
        name: fullName.trim() || "Security Owner",
        email: trimmedEmail,
        role
      });
      setSubmitted(true);
    }
  };

  const strength = password ? getPasswordStrength(password) : null;

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up your CyberSecure workspace and start reducing human cyber risk across your organization."
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <InputField
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          error={errors.fullName}
        />
        <InputField
          label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <div className="space-y-2">
          <InputField
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
          <p className="text-xs text-slate-500">
            Use at least 8 characters. For a stronger password, include numbers,
            symbols, and both upper- and lower-case letters.
          </p>
          {strength && (
            <p className="text-xs">
              Password strength:{" "}
              <span
                className={
                  strength === "strong"
                    ? "font-semibold text-emerald-600"
                    : strength === "medium"
                    ? "font-semibold text-amber-600"
                    : "font-semibold text-red-600"
                }
              >
                {strength.charAt(0).toUpperCase() + strength.slice(1)}
              </span>
            </p>
          )}
        </div>
        <InputField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={errors.confirmPassword}
        />

        <div className="space-y-1 text-sm">
          <label className="inline-flex items-start gap-2 text-slate-700">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-burgundy focus:ring-burgundy"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
            />
            <span>
              I agree to the{" "}
              <button
                type="button"
                className="font-medium text-burgundy hover:text-burgundy/80"
              >
                Terms of Use
              </button>{" "}
              and{" "}
              <button
                type="button"
                className="font-medium text-burgundy hover:text-burgundy/80"
              >
                Privacy Policy
              </button>
              .
            </span>
          </label>
          {errors.terms && (
            <p className="text-xs text-red-600">{errors.terms}</p>
          )}
        </div>

        <PrimaryButton
          type="submit"
          fullWidth
        >
          Create Account
        </PrimaryButton>

        {submitted &&
          !errors.fullName &&
          !errors.email &&
          !errors.password &&
          !errors.confirmPassword &&
          !errors.terms && (
            <p className="text-xs text-emerald-600">
              Account created (mock). You&apos;re now considered logged in and
              can continue into the app.
            </p>
          )}

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-burgundy hover:text-burgundy/80"
          >
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

