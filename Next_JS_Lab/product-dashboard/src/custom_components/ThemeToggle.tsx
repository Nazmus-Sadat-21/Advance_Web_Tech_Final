"use client";

import Button from "@/custom_components/Button";

export default function ThemeToggle() {
  function handleToggle() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <Button variant="secondary" onClick={handleToggle}>
      <span className="dark:hidden">Dark mode</span>
      <span className="hidden dark:inline">Light mode</span>
    </Button>
  );
}
