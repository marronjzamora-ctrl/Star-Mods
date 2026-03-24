import { createContext, useContext, useState, ReactNode } from "react";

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
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

const DEMO_USERS: Record<string, AuthUser & { password: string }> = {
  "operador@starmods.io": {
    name: "NightKiller_X",
    email: "operador@starmods.io",
    password: "123456",
    role: "user",
    balance: 247.50,
    plan: "VIP Élite",
    avatar: "NK",
  },
  "admin@starmods.io": {
    name: "SuperAdmin",
    email: "admin@starmods.io",
    password: "admin123",
    role: "admin",
    balance: 0,
    plan: "Admin",
    avatar: "SA",
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 800));
    const found = DEMO_USERS[email.toLowerCase()];
    if (found && found.password === password) {
      const { password: _, ...userData } = found;
      setUser(userData);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
