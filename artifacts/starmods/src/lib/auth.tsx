import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "user" | "admin";

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  balance: number;
  plan: string;
  avatar: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  loginWithGoogle: (googleUser: { name: string; email: string; picture?: string }) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const STORAGE_KEY = "starmods_session";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@starmods.io";
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

function loadSession(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadSession);

  useEffect(() => {
    if (user) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600));
    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASS) {
      const admin: AuthUser = {
        name: "Administrador",
        email: ADMIN_EMAIL,
        role: "admin",
        balance: 0,
        plan: "Admin",
        avatar: "AD",
      };
      setUser(admin);
      return true;
    }
    return false;
  };

  const loginWithGoogle = (googleUser: { name: string; email: string; picture?: string }) => {
    const initials = googleUser.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    const authUser: AuthUser = {
      name: googleUser.name,
      email: googleUser.email,
      role: "user",
      balance: 0,
      plan: "Estándar",
      avatar: initials,
    };
    setUser(authUser);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
