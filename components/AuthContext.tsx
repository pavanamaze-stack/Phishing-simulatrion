"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";

type UserRole = "user" | "admin";

type User = {
  name: string;
  email: string;
  role: UserRole;
};

type AuthState = {
  isAuthenticated: boolean;
  user: User | null;
  initializing: boolean;
};

type AuthContextValue = AuthState & {
  login: (user: User) => void;
  logout: () => void;
  updateUser: (partial: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "cybersecure_auth";

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    initializing: true
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        setState((prev) => ({ ...prev, initializing: false }));
        return;
      }
      const parsed = JSON.parse(raw) as {
        isAuthenticated?: boolean;
        user?: Partial<User> | null;
      };
      setState({
        isAuthenticated: Boolean(parsed.isAuthenticated),
        user: parsed.user
          ? {
              name: parsed.user.name ?? "Security Owner",
              email: parsed.user.email ?? "user@organization.example",
              role: parsed.user.role ?? "user"
            }
          : null,
        initializing: false
      });
    } catch {
      setState((prev) => ({ ...prev, initializing: false }));
    }
  }, []);

  const login = useCallback((user: User) => {
    const next: AuthState = {
      isAuthenticated: true,
      user,
      initializing: false
    };
    setState(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ isAuthenticated: true, user })
      );
    }
  }, []);

  const logout = useCallback(() => {
    setState({ isAuthenticated: false, user: null, initializing: false });
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const updateUser = useCallback((partial: Partial<User>) => {
    setState((prev) => {
      const nextUser = { ...(prev.user ?? { name: "", email: "" }), ...partial };
      const nextState: AuthState = {
        ...prev,
        user: nextUser
      };
      if (typeof window !== "undefined") {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            isAuthenticated: nextState.isAuthenticated,
            user: nextUser
          })
        );
      }
      return nextState;
    });
  }, []);

  const value: AuthContextValue = {
    ...state,
    login,
    logout,
    updateUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

