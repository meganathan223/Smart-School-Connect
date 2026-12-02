import { Routes, Route } from "react-router-dom";

import WelcomePage from "../pages/welcome/WelcomePage";
import LoginPage from "../pages/auth/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";

import AppLayout from "../layouts/AppLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import RoleDashboard from "../pages/dashboard/RoleDashboard";
import ModulePage from "../pages/shared/ModulePage";

import RoleHomeworkPage from "../pages/shared/RoleHomeworkPage";
import TeacherSubmissionsPage from "../pages/teacher/submissions/TeacherSubmissionsPage";
import ParentDashboard from "../pages/parent/ParentDashboard";
import ChildProgressPage from "../pages/parent/ChildProgressPage";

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

          {/* Teacher and Student Homework */}
          <Route element={<RoleRoute allowedRoles={["teacher", "student"]} />}>
            <Route path="homework" element={<RoleHomeworkPage />} />
          </Route>

          {/* Teacher-only pages */}
          <Route element={<RoleRoute allowedRoles={["teacher"]} />}>
            <Route path="submissions" element={<TeacherSubmissionsPage />} />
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
            <Route path="child-homework" element={<ParentDashboard />} />

            <Route path="child-progress" element={<ChildProgressPage />} />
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
