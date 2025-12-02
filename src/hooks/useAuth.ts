import { useContext } from "react";
import type { AuthContextType } from "../context/AuthProvider";
import AuthContext from "../context/AuthProvider";

// Hook dùng trong component
export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
