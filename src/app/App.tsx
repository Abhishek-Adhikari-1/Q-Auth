import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/admin-layout";
import { lazy } from "react";

const DashboardPage = lazy(() => import("./dashboard/page"));
const ProfilePage = lazy(() => import("./profile/page"));
const UsersPage = lazy(() => import("./users/page"));
const CreatePostPage = lazy(() => import("./create-post/page"));

export default function App() {
  console.log("App");
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/posts" element={<CreatePostPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
