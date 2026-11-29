import useAuth from "../../hooks/useAuth";

import AdminDashboard from "./AdminDashboard";
import TeacherDashboard from "./TeacherDashboard";
import StudentDashboard from "./StudentDashboard";
import ParentDashboard from "./ParentDashboard";

function RoleDashboard() {
  const { user } = useAuth();

  // Display dashboard according to the user's role
  switch (user?.role) {
    case "admin":
      return <AdminDashboard />;

    case "teacher":
      return <TeacherDashboard />;

    case "student":
      return <StudentDashboard />;

    case "parent":
      return <ParentDashboard />;

    default:
      return null;
  }
}

export default RoleDashboard;
