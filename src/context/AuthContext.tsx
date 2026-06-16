import React, { createContext, useContext, useState, useCallback } from "react";
import type { User } from "@/types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role?: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const patientUser: User = {
  id: "U001",
  name: "Muhammad Bilal",
  email: "muhammad.bilal@example.com",
  role: "patient",
  avatar: "/assets/avatar-patient.jpg",
  patientId: "PT-1842",
  mizaajCode: 5,
  phone: "+92 300 1234567",
  registeredAt: "12 Jun 2026",
};

const adminUser: User = {
  id: "U002",
  name: "Dr. Hamid",
  email: "dr.hamid@mufradcure.com",
  role: "admin",
  avatar: "/assets/avatar-admin.jpg",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback((email: string, _password: string, role?: string) => {
    if (role === "admin" || email.includes("admin") || email.includes("hamid")) {
      setUser(adminUser);
    } else {
      setUser(patientUser);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
