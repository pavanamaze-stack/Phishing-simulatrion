"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

type NotificationType = "success" | "error" | "warning" | "info";

type Notification = {
  id: string;
  type: NotificationType;
  message: string;
};

type NotificationContextValue = {
  notifySuccess: (message: string) => void;
  notifyError: (message: string) => void;
  notifyWarning: (message: string) => void;
  notifyInfo: (message: string) => void;
  dismiss: (id: string) => void;
};

const NotificationContext = createContext<NotificationContextValue | undefined>(
  undefined
);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback(
    (type: NotificationType, message: string) => {
      const id = `${type}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      setNotifications((prev) => [...prev, { id, type, message }]);

      // Auto-dismiss after 4 seconds
      setTimeout(() => {
        setNotifications((prev) => prev.filter((n) => n.id !== id));
      }, 4000);
    },
    []
  );

  const dismiss = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const value: NotificationContextValue = {
    notifySuccess: (message) => addNotification("success", message),
    notifyError: (message) => addNotification("error", message),
    notifyWarning: (message) => addNotification("warning", message),
    notifyInfo: (message) => addNotification("info", message),
    dismiss
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationToasts
        notifications={notifications}
        onDismiss={dismiss}
      />
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return ctx;
}

type NotificationToastsProps = {
  notifications: Notification[];
  onDismiss: (id: string) => void;
};

function NotificationToasts({
  notifications,
  onDismiss
}: NotificationToastsProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 top-20 z-[60] flex max-w-sm flex-col gap-2 sm:right-6"
    >
      {notifications.map((n) => (
        <Toast
          key={n.id}
          notification={n}
          onDismiss={() => onDismiss(n.id)}
        />
      ))}
    </div>
  );
}

function Toast({
  notification,
  onDismiss
}: {
  notification: Notification;
  onDismiss: () => void;
}) {
  const { type, message } = notification;

  let borderColor = "border-slate-200";
  let accent = "bg-slate-100";
  let icon = "ℹ";

  if (type === "success") {
    borderColor = "border-emerald-200";
    accent = "bg-emerald-50 text-emerald-700";
    icon = "✓";
  } else if (type === "error") {
    borderColor = "border-red-200";
    accent = "bg-red-50 text-red-700";
    icon = "!";
  } else if (type === "warning") {
    borderColor = "border-amber-200";
    accent = "bg-amber-50 text-amber-700";
    icon = "!";
  } else if (type === "info") {
    borderColor = "border-sky-200";
    accent = "bg-sky-50 text-sky-700";
    icon = "i";
  }

  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 rounded-2xl border ${borderColor} bg-white px-4 py-3 text-sm shadow-soft transition-transform duration-200`}
      role="status"
    >
      <div
        className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${accent}`}
        aria-hidden
      >
        {icon}
      </div>
      <div className="flex-1 text-slate-800">{message}</div>
      <button
        type="button"
        onClick={onDismiss}
        className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 text-xs text-slate-500 transition hover:border-burgundy hover:text-burgundy"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

