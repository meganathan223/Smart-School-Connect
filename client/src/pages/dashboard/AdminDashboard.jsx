import DashboardWelcome from "./DashboardWelcome";

function AdminDashboard() {
  return (
    <DashboardWelcome
      title="Admin Dashboard"
      description="Manage your school from one central workspace."
      features={[
        "Manage Users and Roles",
        "Manage School Settings",
        "Monitor School Activities",
      ]}
    />
  );
}

export default AdminDashboard;
