import { useEffect, useState } from "react";

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let stored = localStorage.getItem("theme") as "light" | "dark" | null;

    if (!stored) {
      stored = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

      localStorage.setItem("theme", stored);
    }

    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(stored);
    setTheme(stored);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);

    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(newTheme);
  };

  return { theme, toggleTheme };
}
