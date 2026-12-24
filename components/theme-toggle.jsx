"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMounted } from "@/hooks/use-mounted";

export function ThemeToggle({ className }) {
  const { resolvedTheme, setTheme } = useTheme();
  // The theme is only known in the browser; render a neutral icon until then
  // so the server and client markup match.
  const mounted = useMounted();

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "grid size-9 place-items-center rounded-[9px] border bg-card text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground cursor-pointer",
        className
      )}
    >
      {isDark ? <Sun className="size-[17px]" /> : <Moon className="size-[17px]" />}
    </button>
  );
}

export default ThemeToggle;
