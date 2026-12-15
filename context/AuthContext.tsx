// Imports
import { createContext, useContext, useMemo, useState, ReactNode } from 'react';

// AuthContext type
type AuthContextValue = {
  user: string | null;
  isLoggedIn: boolean;
  login: (name: string) => void;
  logout: () => void;
};

// Create AuthContext
const AuthContext = createContext<AuthContextValue | null>(null);

// AuthProvider component
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: user !== null,
      login: (name: string) => setUser(name.trim() || 'Elliot'),
      logout: () => setUser(null),
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to use AuthContext
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}