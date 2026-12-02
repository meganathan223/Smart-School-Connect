import { useSelector } from "react-redux";

import TeacherHomeworkPage from "../teacher/homework/TeacherHomeworkPage";
import StudentHomeworkPage from "../student/homework/StudentHomeworkPage";

function RoleHomeworkPage() {
  const user = useSelector((state) => state.auth.user);

  // Display homework page based on logged-in user's role
  if (user?.role === "teacher") {
    return <TeacherHomeworkPage />;
  }

  if (user?.role === "student") {
    return <StudentHomeworkPage />;
  }

  return null;
}

export default RoleHomeworkPage;
