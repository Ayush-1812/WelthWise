"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Light / dark theme, stored per browser. Follows the system until the user picks one. */
export function ThemeProvider({ children }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
