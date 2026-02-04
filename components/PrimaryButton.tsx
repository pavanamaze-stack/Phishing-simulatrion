"use client";

import type { ButtonHTMLAttributes } from "react";

type PrimaryButtonProps = {
  fullWidth?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function PrimaryButton({
  fullWidth,
  className = "",
  children,
  ...props
}: PrimaryButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-burgundy/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

