import { createContext, useContext, useState, ReactNode } from "react";

export type Role = "guest" | "student" | "counselor" | "admin";

export interface User {
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  role: Role;
  major?: string;
}

interface AuthContextType {
  role: Role;
  setRole: (role: Role) => void;
  user: User | null;
  login: (email: string, password: string, loginRole: Role) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USERS: Record<Role, User> = {
  guest: { name: "Guest", email: "", role: "guest" },
  student: { name: "Alex Johnson", email: "alex@student.edu", role: "student" },
  counselor: { name: "Dr. Sarah Jenkins", email: "sarah@careerpathAI.com", role: "counselor" },
  admin: { name: "Admin User", email: "admin@careerpathAI.com", role: "admin" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("guest");
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, _password: string, loginRole: Role) => {
    await new Promise((resolve) => setTimeout(resolve, 900));
    const mockUser: User = {
      ...MOCK_USERS[loginRole],
      email,
    };
    setUser(mockUser);
    setRole(loginRole);
  };

  const signup = async (data: SignupData) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ name: data.name, email: data.email, role: data.role });
    setRole(data.role);
  };

  const logout = () => {
    setUser(null);
    setRole("guest");
  };

  // Allow demo role switcher to also update user
  const handleSetRole = (newRole: Role) => {
    setRole(newRole);
    if (newRole === "guest") {
      setUser(null);
    } else {
      setUser(MOCK_USERS[newRole]);
    }
  };

  return (
    <AuthContext.Provider value={{ role, setRole: handleSetRole, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
