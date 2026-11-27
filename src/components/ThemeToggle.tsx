import { Button } from "@cloudflare/kumo/components/button";
import {
  MoonIcon as Moon,
  SunIcon as Sun,
} from "@phosphor-icons/react";

export const THEME_STORAGE_KEY = "promptdrake-theme";

export function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.mode === "dark" ? "light" : "dark";

    root.dataset.mode = next;

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      return;
    }
  };

  return (
    <Button
      variant="secondary"
      shape="square"
      aria-label="Toggle color theme"
      title="Toggle color theme"
      onClick={toggleTheme}
    >
      <Sun className="theme-light-icon size-4" weight="bold" aria-hidden="true" />
      <Moon className="theme-dark-icon size-4" weight="bold" aria-hidden="true" />
    </Button>
  );
}
