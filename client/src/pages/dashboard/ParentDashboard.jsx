import DashboardWelcome from "./DashboardWelcome";

function ParentDashboard() {
  return (
    <DashboardWelcome
      title="Parent Dashboard"
      description="Stay informed about your child's school activities."
      features={[
        "View Child's Homework",
        "Monitor Child's Progress",
        "Read Teacher Messages",
      ]}
    />
  );
}

export default ParentDashboard;
