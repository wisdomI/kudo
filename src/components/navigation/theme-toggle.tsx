"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme } = useTheme();

  function toggle() {
    const root = document.documentElement;
    const nextIsDark = !root.classList.contains("dark");
    root.classList.add("theme-animating");
    setTheme(nextIsDark ? "dark" : "light");
    window.setTimeout(() => root.classList.remove("theme-animating"), 280);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="inline-flex size-11 items-center justify-center rounded-md border border-border bg-surface text-foreground"
      aria-label="Switch colour theme"
    >
      <span className="relative size-[18px]">
        <Sun
          className="absolute inset-0 size-[18px] scale-0 transition-transform duration-200 dark:scale-100"
          aria-hidden="true"
        />
        <Moon
          className="absolute inset-0 size-[18px] scale-100 transition-transform duration-200 dark:scale-0"
          aria-hidden="true"
        />
      </span>
    </button>
  );
}
