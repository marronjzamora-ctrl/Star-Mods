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

interface StoredUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  balance: number;
  plan: string;
  avatar: string;
  createdAt: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<"ok" | "invalid" | "not_found">;
  register: (name: string, email: string, password: string) => Promise<"ok" | "exists">;
  loginWithGoogle: (googleUser: { name: string; email: string; picture?: string }) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const SESSION_KEY = "starmods_session";
const USERS_KEY = "starmods_users";

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || "admin@starmods.io";
const ADMIN_PASS = import.meta.env.VITE_ADMIN_PASSWORD || "admin123";

function loadSession(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function makeAvatar(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(loadSession);

  useEffect(() => {
    if (user) sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else sessionStorage.removeItem(SESSION_KEY);
  }, [user]);

  const login = async (email: string, password: string): Promise<"ok" | "invalid" | "not_found"> => {
    await new Promise((r) => setTimeout(r, 600));
    const emailLower = email.toLowerCase().trim();

    if (emailLower === ADMIN_EMAIL.toLowerCase() && password === ADMIN_PASS) {
      setUser({ name: "Administrador", email: ADMIN_EMAIL, role: "admin", balance: 0, plan: "Admin", avatar: "AD" });
      return "ok";
    }

    const users = loadUsers();
    const found = users.find((u) => u.email.toLowerCase() === emailLower);
    if (!found) return "not_found";
    if (found.password !== password) return "invalid";

    const { password: _p, createdAt: _c, ...userData } = found;
    setUser(userData);
    return "ok";
  };

  const register = async (name: string, email: string, password: string): Promise<"ok" | "exists"> => {
    await new Promise((r) => setTimeout(r, 600));
    const emailLower = email.toLowerCase().trim();
    const users = loadUsers();

    if (emailLower === ADMIN_EMAIL.toLowerCase()) return "exists";
    if (users.some((u) => u.email.toLowerCase() === emailLower)) return "exists";

    const newUser: StoredUser = {
      name: name.trim(),
      email: emailLower,
      password,
      role: "user",
      balance: 0,
      plan: "Estándar",
      avatar: makeAvatar(name.trim()),
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, newUser]);

    const { password: _p, createdAt: _c, ...userData } = newUser;
    setUser(userData);
    return "ok";
  };

  const loginWithGoogle = (googleUser: { name: string; email: string; picture?: string }) => {
    const emailLower = googleUser.email.toLowerCase().trim();
    const users = loadUsers();
    const existing = users.find((u) => u.email.toLowerCase() === emailLower);

    if (!existing) {
      const newUser: StoredUser = {
        name: googleUser.name,
        email: emailLower,
        password: "",
        role: "user",
        balance: 0,
        plan: "Estándar",
        avatar: makeAvatar(googleUser.name),
        createdAt: new Date().toISOString(),
      };
      saveUsers([...users, newUser]);
    }

    setUser({
      name: existing?.name ?? googleUser.name,
      email: emailLower,
      role: "user",
      balance: existing?.balance ?? 0,
      plan: existing?.plan ?? "Estándar",
      avatar: existing?.avatar ?? makeAvatar(googleUser.name),
    });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, register, loginWithGoogle, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
