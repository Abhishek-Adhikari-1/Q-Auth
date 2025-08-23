import { useState, Suspense, lazy } from "react";
import {
  Dialog,
  DialogPanel,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import {
  XMarkIcon,
  ChartPieIcon,
  UserGroupIcon,
  UserCircleIcon,
  DocumentTextIcon,
} from "@heroicons/react/24/outline";
import {
  FunnelIcon,
} from "@heroicons/react/20/solid";

const Dash = lazy(() => import("../../app/dashboard/page"));
const Profile = lazy(() => import("../../app/profile/page"));
const Users = lazy(() => import("../../app/users/page"));
const Posts = lazy(() => import("../../app/create-post/page"));

const subCategories = [
  {
    name: "Dashboard",
    current: "dash",
    icon: ChartPieIcon,
    component: Dash,
  },
  {
    name: "Profile",
    current: "profile",
    badge: true,
    icon: UserCircleIcon,
    component: Profile,
  },
  {
    name: "Users",
    current: "users",
    icon: UserGroupIcon,
    component: Users,
  },
  {
    name: "Posts",
    current: "posts",
    icon: DocumentTextIcon,
    component: Posts,
  },
];

export default function DemoSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [current, setCurrent] = useState("dash");

  const CurrentComponent =
    subCategories.find((c) => c.current === current)?.component || null;

  const currentUser = {
    id: 1,
    name: "Tom Cook",
    email: "Hx4uM@example.com",
    role: "admin",
  };

  return (
    <div className="flex h-screen bg-slate-50">
      {/* LEFT SIDEBAR (Desktop) */}
      <aside className="hidden lg:flex lg:flex-col w-64 border-r bg-white shadow-sm">
        <div className="p-4 text-lg font-bold text-indigo-600">Q Manager</div>
        <nav className="flex-1 overflow-y-auto p-2">
          <ul className="space-y-1">
            {subCategories.map((category) => (
              <li key={category.name}>
                <button
                  onClick={() => setCurrent(category.current)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer
                    ${
                      current === category.current
                        ? "bg-indigo-100 text-indigo-600"
                        : "hover:bg-indigo-50 text-slate-700"
                    }`}
                >
                  <category.icon className="h-5 w-5 shrink-0" />
                  <span>{category.name}</span>
                  {category.badge && (
                    <span className="ml-auto bg-indigo-50 text-indigo-500 text-xs font-semibold px-2 py-0.5 rounded">
                      {currentUser.role}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* MOBILE SIDEBAR */}
      <Transition show={mobileOpen}>
        <Dialog className="relative z-40 lg:hidden" onClose={setMobileOpen}>
          <TransitionChild
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25" />
          </TransitionChild>

          <div className="fixed inset-0 flex">
            <TransitionChild
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <DialogPanel className="relative flex flex-col w-64 bg-white shadow-lg">
                <div className="flex items-center justify-between px-4 py-3">
                  <h2 className="text-lg font-bold text-slate-800">Menu</h2>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
                <nav className="p-2 flex-1 overflow-y-auto">
                  <ul className="space-y-1">
                    {subCategories.map((category) => (
                      <li key={category.name}>
                        <button
                          key={category.name}
                          onClick={() => {
                            setCurrent(category.current);
                            setMobileOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer
                    ${
                      current === category.current
                        ? "bg-indigo-100 text-indigo-600"
                        : "hover:bg-indigo-50 text-slate-700"
                    }`}
                        >
                          <category.icon className="h-5 w-5 shrink-0" />
                          <span>{category.name}</span>
                          {category.badge && (
                            <span className="ml-auto bg-indigo-50 text-indigo-500 text-xs font-semibold px-2 py-0.5 rounded">
                              {currentUser.role}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 border-b bg-white shadow-sm">
          <h1 className="text-xl font-bold text-slate-800 capitalize">
            {current}
          </h1>
          <button
            className="lg:hidden p-2 rounded-md text-slate-500 hover:text-slate-700"
            onClick={() => setMobileOpen(true)}
          >
            <FunnelIcon className="h-6 w-6" />
          </button>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          {CurrentComponent && (
            <Suspense fallback={<div>Loading...</div>}>
              <CurrentComponent />
            </Suspense>
          )}
        </main>
      </div>
    </div>
  );
}