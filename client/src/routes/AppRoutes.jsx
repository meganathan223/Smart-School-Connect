import { Routes, Route } from "react-router-dom";

import WelcomePage from "../pages/welcome/WelcomePage";
import LoginPage from "../pages/auth/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";

import AppLayout from "../layouts/AppLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import RoleDashboard from "../pages/dashboard/RoleDashboard";
import ModulePage from "../pages/shared/ModulePage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Only logged-in users can access dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<AppLayout />}>
          {/* Role-specific dashboard */}
          <Route index element={<RoleDashboard />} />

          {/* Admin-only pages */}
          <Route element={<RoleRoute allowedRoles={["admin"]} />}>
            <Route
              path="users"
              element={
                <ModulePage
                  title="User Management"
                  description="Manage administrators, teachers, students and parents."
                />
              }
            />

            <Route
              path="school-settings"
              element={
                <ModulePage
                  title="School Settings"
                  description="Manage your school configuration."
                />
              }
            />
          </Route>

          {/* Teacher and student pages */}
          <Route element={<RoleRoute allowedRoles={["teacher", "student"]} />}>
            <Route
              path="homework"
              element={
                <ModulePage
                  title="Homework"
                  description="Manage and view assigned homework."
                />
              }
            />
          </Route>

          {/* Teacher-only pages */}
          <Route element={<RoleRoute allowedRoles={["teacher"]} />}>
            <Route
              path="submissions"
              element={
                <ModulePage
                  title="Submissions"
                  description="Review student homework submissions."
                />
              }
            />
          </Route>

          {/* Student-only pages */}
          <Route element={<RoleRoute allowedRoles={["student"]} />}>
            <Route
              path="tasks"
              element={
                <ModulePage
                  title="My To-do"
                  description="Manage your learning tasks."
                />
              }
            />

            <Route
              path="progress"
              element={
                <ModulePage
                  title="My Progress"
                  description="View your learning progress."
                />
              }
            />
          </Route>

          {/* Parent-only pages */}
          <Route element={<RoleRoute allowedRoles={["parent"]} />}>
            <Route
              path="child-homework"
              element={
                <ModulePage
                  title="Child's Homework"
                  description="View homework assigned to your child."
                />
              }
            />

            <Route
              path="child-progress"
              element={
                <ModulePage
                  title="Child's Progress"
                  description="Monitor your child's learning progress."
                />
              }
            />
          </Route>

          {/* Teacher and parent messaging */}
          <Route element={<RoleRoute allowedRoles={["teacher", "parent"]} />}>
            <Route
              path="messages"
              element={
                <ModulePage
                  title="Messages"
                  description="Communicate with teachers and parents."
                />
              }
            />
          </Route>

          {/* Shared account pages */}
          <Route
            path="profile"
            element={
              <ModulePage
                title="My Profile"
                description="View your account information."
              />
            }
          />

          <Route
            path="settings"
            element={
              <ModulePage
                title="Settings"
                description="Manage your account preferences."
              />
            }
          />
        </Route>
      </Route>

      {/* Unknown URLs */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
