"use client";

import { MoonIcon, SunIcon } from "@/components/Icons";
import { THEME_KEY, type Theme } from "@/lib/theme";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function toggleTheme() {
  const root = document.documentElement;
  const system = systemTheme();
  const current = root.getAttribute("data-theme") ?? system;
  const next: Theme = current === "dark" ? "light" : "dark";

  // Back in step with the system: drop the override and follow it again.
  const followsSystem = next === system;
  if (followsSystem) {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", next);
  }

  try {
    if (followsSystem) {
      window.localStorage.removeItem(THEME_KEY);
    } else {
      window.localStorage.setItem(THEME_KEY, next);
    }
  } catch {
    // Blocked storage: the choice still holds until the page is reloaded.
  }
}

/** CSS decides which icon shows, so server and client markup never differ. */
export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="밝은 화면과 어두운 화면 바꾸기"
      className="-m-2.5 p-2.5 transition-opacity duration-150 hover:opacity-70"
    >
      <MoonIcon className="size-5 dark:hidden" />
      <SunIcon className="hidden size-5 dark:block" />
    </button>
  );
}
