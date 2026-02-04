"use client";

import type { InputHTMLAttributes } from "react";

type InputFieldProps = {
  label: string;
  name: string;
  error?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "name">;

export function InputField({
  label,
  name,
  error,
  type = "text",
  ...props
}: InputFieldProps) {
  const describedBy = error ? `${name}-error` : undefined;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`block w-full rounded-xl border px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-burgundy focus:ring-offset-1 focus:ring-offset-white ${
          error
            ? "border-red-400 focus:border-red-500"
            : "border-slate-200 focus:border-burgundy"
        }`}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...props}
      />
      {error && (
        <p
          id={describedBy}
          className="text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}

