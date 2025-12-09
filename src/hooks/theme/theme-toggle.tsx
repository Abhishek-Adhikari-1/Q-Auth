import { useTheme } from "./use-theme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isLight}
      aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
      className="aria-keyboard-focus focus-visible:ring flex items-center justify-between w-full px-3 py-2 rounded-md hover:bg-slate-100 dark:hover:bg-[#181e29] transition-colors"
    >
      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
        Light Mode
      </span>
      <div className="relative w-10 h-5">
        <input
          type="checkbox"
          id="theme-toggle"
          className="peer hidden"
          checked={isLight}
          readOnly
        />
        {/* Track */}
        <div className="w-full h-full rounded-full bg-gradient-to-r from-gray-300 to-gray-400 dark:from-gray-700 dark:to-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-indigo-500 peer-checked:to-purple-600 transition-colors"></div>
        {/* Dot */}
        <div
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full shadow-md bg-white dark:bg-slate-300 transition-transform duration-300 flex items-center justify-center ${
            isLight ? "translate-x-5" : "translate-x-0"
          }`}
        ></div>
      </div>
    </button>
  );
}
