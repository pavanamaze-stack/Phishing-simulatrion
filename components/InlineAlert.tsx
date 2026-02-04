"use client";

type InlineAlertProps = {
  type: "success" | "error" | "warning" | "info";
  message: string;
};

export function InlineAlert({ type, message }: InlineAlertProps) {
  let classes =
    "rounded-xl border px-3 py-2 text-xs sm:text-sm flex items-start gap-2";
  let icon = "";

  if (type === "success") {
    classes += " border-emerald-100 bg-emerald-50 text-emerald-700";
    icon = "✓";
  } else if (type === "error") {
    classes += " border-red-100 bg-red-50 text-red-700";
    icon = "!";
  } else if (type === "warning") {
    classes += " border-amber-100 bg-amber-50 text-amber-700";
    icon = "!";
  } else {
    classes += " border-sky-100 bg-sky-50 text-sky-700";
    icon = "i";
  }

  return (
    <div className={classes} role="status">
      <span className="mt-0.5 text-xs font-semibold" aria-hidden>
        {icon}
      </span>
      <span>{message}</span>
    </div>
  );
}

