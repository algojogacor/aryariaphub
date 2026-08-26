"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

interface DarkModeToggleProps {
  ariaLabel?: string;
  lightLabel?: string;
  darkLabel?: string;
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined" || typeof MutationObserver === "undefined") {
    return () => {};
  }
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.attributeName === "class") {
        callback();
      }
    }
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return false;
}

export function DarkModeToggle({
  ariaLabel = "Toggle color theme",
  lightLabel = "Switch to light theme",
  darkLabel = "Switch to dark theme",
}: DarkModeToggleProps) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    try {
      const doc = document.documentElement;
      const nextDark = !doc.classList.contains("dark");
      if (nextDark) {
        doc.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        doc.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    } catch {
      /* ignore */
    }
  }, []);

  const activeLabel = isDark ? lightLabel : darkLabel;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={activeLabel || ariaLabel}
      title={activeLabel || ariaLabel}
      className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-ink/10 bg-base text-ink/65 shadow-[0_2px_10px_-6px_rgb(26_26_26/0.25)] transition-all duration-200 hover:border-ink/25 hover:text-action active:scale-95 cursor-pointer"
    >
      {isDark ? (
        <Sun size={15} strokeWidth={2} aria-hidden="true" className="text-amber-400" />
      ) : (
        <Moon size={15} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  );
}
