"use client";

import { useTheme } from "./ThemeProvider";
import Icon from "@/components/ui/Icon";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const IconComponent = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      data-js-only="theme-toggle"
      className="rounded-md border border-control-line px-2.5 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
      aria-label={`Switch to ${nextTheme} theme`}
      onClick={toggleTheme}
    >
      <Icon icon={IconComponent} size={18} className="text-foreground" />
      <span className="sr-only">
        {theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
      </span>
    </button>
  );
}
