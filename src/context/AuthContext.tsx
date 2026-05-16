"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { getUserFromToken } from "@/lib/auth";
import Cookies from "js-cookie";

type User = ReturnType<typeof getUserFromToken>;

interface AuthContextType {
  user: User;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  refreshUser: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(getUserFromToken());

  const refreshUser = () => {
    setUser(getUserFromToken());
  };

  useEffect(() => {
    const checkToken = () => {
      const token = Cookies.get("token");
      const currentUser = getUserFromToken();

      if (token && !user) {
        setUser(currentUser);
      } else if (!token && user) {
        setUser(null);
      }
    };

    // Check once on mount
    checkToken();

    // Update on storage events (other tabs) and on window focus
    const onStorage = () => checkToken();
    const onFocus = () => checkToken();

    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", onFocus);
    };
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
