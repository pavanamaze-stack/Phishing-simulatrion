"use client";

import type { ReactNode } from "react";
import { AuthProvider } from "@/components/AuthContext";
import { CoursesProvider } from "@/components/CoursesContext";
import { NotificationProvider } from "@/components/NotificationContext";
import { ThemeProvider } from "@/components/ThemeContext";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <CoursesProvider>{children}</CoursesProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

