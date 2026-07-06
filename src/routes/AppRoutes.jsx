import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Unauthorized from "../pages/Unauthorized";

import UserDashboard from "../pages/user/UserDashboard";
import ProfilePage from "../pages/user/ProfilePage";
import ClassesPage from "../pages/user/ClassesPage";
import ReservationsPage from "../pages/user/ReservationsPage";

import CoachDashboard from "../pages/coach/CoachDashboard";
import CoachSchedulePage from "../pages/coach/CoachSchedulePage";
import CoachClassesPage from "../pages/coach/CoachClassesPage";
import CoachProfilePage from "../pages/coach/CoachProfilePage";
import CoachRoomsPage from "../pages/coach/CoachRoomsPage";

import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminProfilePage from "../pages/admin/AdminProfilePage";
import UsersPage from "../pages/admin/UsersPage";
import SportsPage from "../pages/admin/SportsPage";
import RoomsPage from "../pages/admin/RoomsPage";
import SportRoomsPage from "../pages/admin/SportRoomsPage";
import ClassSchedulesPage from "../pages/admin/ClassSchedulesPage";

import UserLayout from "../layouts/UserLayout";
import CoachLayout from "../layouts/CoachLayout";
import AdminLayout from "../layouts/AdminLayout";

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

        <Route
          path="/coach"
          element={
            <RoleRoute allowedRoles={["coach"]}>
              <CoachLayout />
            </RoleRoute>
          }
        >
          <Route path="dashboard" element={<CoachDashboard />} />
          <Route path="classes" element={<CoachClassesPage />} />
          <Route path="schedule" element={<CoachSchedulePage />} />
          <Route path="rooms" element={<CoachRoomsPage />} />
          <Route path="profile" element={<CoachProfilePage />} />
        </Route>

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
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="sport-rooms" element={<SportRoomsPage />} />
          <Route path="class-schedules" element={<ClassSchedulesPage />} />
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