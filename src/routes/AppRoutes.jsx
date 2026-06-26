import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Unauthorized from "../pages/Unauthorized";

// USER
import UserDashboard from "../pages/user/UserDashboard";
import ProfilePage from "../pages/user/ProfilePage";
import ClassesPage from "../pages/user/ClassesPage";
import ReservationsPage from "../pages/user/ReservationsPage";

// COACH
import CoachDashboard from "../pages/coach/CoachDashboard";
import CoachStudentsPage from "../pages/coach/CoachStudentsPage";
import CoachSchedulePage from "../pages/coach/CoachSchedulePage";
import CoachClassesPage from "../pages/coach/CoachClassesPage";
import CoachProfilePage from "../pages/coach/CoachProfilePage";

// ADMIN
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProfilePage from "../pages/admin/AdminProfilePage";
import SportsPage from "../pages/admin/SportsPage";
import UsersPage from "../pages/admin/UsersPage";

// LAYOUTS
import UserLayout from "../layouts/UserLayout";
import CoachLayout from "../layouts/CoachLayout";
import AdminLayout from "../layouts/AdminLayout";

// ROUTES
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* USER */}
        <Route
          path="/user"
          element={
            <RoleRoute allowedRoles={["user"]}>
              <UserLayout />
            </RoleRoute>
          }
        >
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="classes" element={<ClassesPage />} />
          <Route path="reservations" element={<ReservationsPage />} />
        </Route>

        {/* COACH */}
        <Route
          path="/coach"
          element={
            <RoleRoute allowedRoles={["coach"]}>
              <CoachLayout />
            </RoleRoute>
          }
        >
          <Route path="dashboard" element={<CoachDashboard />} />
          <Route path="students" element={<CoachStudentsPage />} />
          <Route path="schedule" element={<CoachSchedulePage />} />
          <Route path="classes" element={<CoachClassesPage />} />
          <Route path="profile" element={<CoachProfilePage />} />
        </Route>

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={["admin"]}>
              <AdminLayout />
            </RoleRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="profile" element={<AdminProfilePage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="sports" element={<SportsPage />} />
        </Route>

        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;