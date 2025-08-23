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
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between px-6 py-4 drop-shadow-sm bg-white pl-14 lg:pl-4">
          <h1 className="text-xl font-bold text-slate-800">
            {environmentVariable.app.name}
          </h1>
        </header>
        <main className="flex-1 overflow-y-auto p-6 bg-slate-100">
          <Suspense fallback={<LoadingSpinner />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
