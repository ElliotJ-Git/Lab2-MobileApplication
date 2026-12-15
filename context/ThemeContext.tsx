// Imports
import { createContext, useContext, useMemo, useState, ReactNode } from 'react';
import { darkColors, lightColors, Colors } from '../theme';

// ThemeContext type
type ThemeContextValue = {
  colors: Colors;
  isDark: boolean;
  toggleTheme: () => void;
};

// Create ThemeContext
const ThemeContext = createContext<ThemeContextValue | null>(null);

// ThemeProvider component
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);

  const value = useMemo(
    () => ({
      colors: isDark ? darkColors : lightColors,
      isDark,
      toggleTheme: () => setIsDark((prev) => !prev),
    }),
    [isDark]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// Custom hook to use ThemeContext
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}