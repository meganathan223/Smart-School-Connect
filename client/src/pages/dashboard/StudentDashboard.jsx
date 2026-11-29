import DashboardWelcome from "./DashboardWelcome";

function StudentDashboard() {
  return (
    <DashboardWelcome
      title="Student Dashboard"
      description="View your learning activities and track your progress."
      features={[
        "View My Homework",
        "Manage My To-do List",
        "Track My Progress",
      ]}
    />
  );
}

export default StudentDashboard;
