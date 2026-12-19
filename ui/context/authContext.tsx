"use client"

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
  type FC,
} from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/utils/apiUtils";
import { removeAuthToken, setAuthToken, type User } from "@/utils/authUtils";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    name: string,
    email: string,
    password: string,
    role: string
  ) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

interface LoginResponse {
  token: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const { toast } = useToast();

  const refreshUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setUser(null);
        return;
      }

      try {
        const userData = await apiRequest("/api/auth/profile", {
          authenticated: true,
        }) as User;
        setUser(userData);
      } catch (error) {
        console.error("Error refreshing user:", error);
        // If the token is invalid, clear it
        if (error instanceof Error && error.message.includes("401")) {
          localStorage.removeItem("token");
          setAuthToken("");
        }
        setUser(null);
      }
    } catch (error) {
      console.error("Unexpected error in refreshUser:", error);
      setUser(null);
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    role: string
  ) => {
    try {
      const response = (await apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role }),
        headers: {
          "Content-Type": "application/json",
        },
      })) as LoginResponse;
      const token = response.token;
      localStorage.setItem("token", token);
      setAuthToken(token);
      await refreshUser();
      router.push("/");
    } catch (error) {
      console.log("Error registering:", error);
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: "An error occurred during registration.",
      });
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = (await apiRequest("/api/auth/login", {
        method: "POST",
        body: { email, password },
        headers: {
          "Content-Type": "application/json",
        },
      })) as LoginResponse;
      const token = response.token;
      localStorage.setItem("token", token);
      setAuthToken(token);
      await refreshUser();
    } catch (error) {
      console.error("Login error:", error);
      toast({
        variant: "destructive",
        title: "Login failed",
        description: "Invalid email or password.",
      });
    }
  };

  const logout = async () => {
    try {
      await removeAuthToken();
      setUser(null);
      router.push("/login");
      toast({
        title: "Logged out successfully",
        description: "You have been logged out.",
      });
    } catch (error) {
      console.error("Error logging out:", error);
      toast({
        variant: "destructive",
        title: "Logout failed",
        description: "An error occurred while trying to log out.",
      });
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      setLoading(true);
      try {
        await refreshUser();
      } catch (error) {
        console.error("Error in checkAuth:", error);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
