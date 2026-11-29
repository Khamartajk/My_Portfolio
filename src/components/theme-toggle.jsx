
"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);

  function toggleTheme() {
    const currentTheme =
      document.documentElement.dataset.theme || "light";

    const nextTheme =
      currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;

    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {
      console.warn("Unable to save theme preference:", error);
    }

    setTheme(nextTheme);
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? "Switch to light theme" : "Switch to dark theme"
      }
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-foreground transition hover:border-[#00C6A7]/50 hover:bg-surface-secondary hover:text-[#00C6A7]"
    >
      {isDark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
