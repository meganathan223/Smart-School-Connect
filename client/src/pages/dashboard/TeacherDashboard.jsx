import DashboardWelcome from "./DashboardWelcome";

function TeacherDashboard() {
  return (
    <DashboardWelcome
      title="Teacher Dashboard"
      description="Manage homework, student submissions and parent communication."
      features={[
        "Create Homework",
        "Review Submissions",
        "Send Parent Messages",
      ]}
    />
  );
}

export default TeacherDashboard;
