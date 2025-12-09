// import { Outlet } from "react-router-dom";
// import Sidebar from "../../components/sidebar/sidebar";

// export default function AdminLayout() {
//   return (
//     <div className="flex h-screen">
//       <Sidebar />

//       <div className="flex-1 p-4 overflow-y-auto">
//         <Outlet />
//       </div>
//     </div>
//   );
// }

import { Outlet } from "react-router-dom";
import { Suspense } from "react";
import Sidebar from "../../components/sidebar/sidebar";
import { environmentVariable } from "../../utils/app/appConfig";
import LoadingSpinner from "../../components/ui/loading";

export default function AdminLayout() {
  console.log("AdminLayout");
  return (
    <div className="flex h-dvh bg-surface">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 drop-shadow-sm bg-background pl-14 lg:pl-4 sticky top-0 left-0">
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-200">
            {environmentVariable.app.name}
          </h1>
        </header>
        <main className="flex-1 overflow-y-auto bg-surface">
          <Suspense fallback={<LoadingSpinner />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
