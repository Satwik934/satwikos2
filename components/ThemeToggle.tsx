
"use client";

import { useEffect, useState } from "react";
import { Lightbulb, LightbulbOff } from "lucide-react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(
      document.documentElement.dataset.theme === "dark"
        ? "dark"
        : "light"
    );
  }, []);

  function changeTheme() {
    const next = theme === "light" ? "dark" : "light";

    setTheme(next);
    document.documentElement.dataset.theme = next;

    try {
      localStorage.setItem("satwikos-theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={changeTheme}
      className="theme-toggle"
      aria-label="Toggle light and dark mode"
      title="Switch theme"
    >
      {theme === "light" ? (
        <Lightbulb size={20} />
      ) : (
        <LightbulbOff size={20} />
      )}
    </button>
  );
}