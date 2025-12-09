import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { NavLink } from "react-router-dom";
import {
  XMarkIcon,
  ChartPieIcon,
  UserGroupIcon,
  UserCircleIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { environmentVariable } from "../../utils/app/appConfig";
import ThemeToggle from "../../hooks/theme/theme-toggle";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: ChartPieIcon },
  { name: "Profile", path: "/profile", icon: UserCircleIcon, badge: "admin" },
  { name: "Users", path: "/users", icon: UserGroupIcon },
  { name: "Posts", path: "/posts", icon: DocumentTextIcon },
];

export default function Sidebar() {
  console.log("Sidebar");
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = (
    <nav className="p-2 flex flex-1 flex-col overflow-y-auto">
      <ul className="space-y-1 flex-1">
        {navItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex select-none items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium aria-keyboard-focus focus-visible:ring-1 ${
                  isActive
                    ? "bg-indigo-100 text-indigo-600 focus-visible:ring-offset-2 dark:bg-[#1c2431] dark:text-slate-100 focus-visible:ring-offset-surface"
                    : "hover:bg-indigo-50 text-slate-700 focus-visible:ring-offset-0 dark:hover:bg-[#181e29] dark:text-slate-300"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              <span>{item.name}</span>
              {item.badge && (
                <span className="ml-auto bg-indigo-50 dark:bg-[#1c2431] text-slate-500 dark:text-indigo-200 text-xs font-semibold px-2 py-0.5 rounded">
                  {item.badge}
                </span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
      <div className="mt-6 pt-2 border-t border-border-200">
        <ThemeToggle />
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-64 border-r border-border-300 bg-background">
        <div className="p-4 text-lg font-bold text-accent">
          {environmentVariable.app.name}
        </div>
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      <Transition show={mobileOpen}>
        <Dialog className="relative z-40 lg:hidden" onClose={setMobileOpen}>
          <TransitionChild
            enter="transition-opacity duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25 dark:bg-white/20" />
          </TransitionChild>
          <div className="fixed inset-0 flex">
            <TransitionChild
              enter="transition-transform duration-300"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition-transform duration-300"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <DialogPanel className="relative flex flex-col w-64 bg-background shadow-lg">
                <div className="flex items-center justify-between px-4 py-3">
                  <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                    {environmentVariable.app.name}
                  </h2>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
                {SidebarContent}
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* Toggle Button for Mobile */}
      <button
        type="button"
        className="lg:hidden z-10 fixed top-2 left-2 p-2 rounded-md text-slate-500 bg-slate-100 shadow hover:text-slate-700 cursor-pointer"
        onClick={() => setMobileOpen(true)}
      >
        <svg
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>
    </>
  );
}
