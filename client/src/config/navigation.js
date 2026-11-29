import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutlineOutlined";
import ChecklistOutlinedIcon from "@mui/icons-material/ChecklistOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlineOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

// Common menu items available to every role
const accountNavigation = [
  {
    label: "My Profile",
    path: "/dashboard/profile",
    icon: PersonOutlineIcon,
  },
  {
    label: "Settings",
    path: "/dashboard/settings",
    icon: SettingsOutlinedIcon,
  },
];

// Menu items based on user role
export const navigationByRole = {
  admin: [
    {
      label: "Overview",
      path: "/dashboard",
      icon: DashboardOutlinedIcon,
      end: true,
    },
    {
      label: "User Management",
      path: "/dashboard/users",
      icon: PeopleAltOutlinedIcon,
    },
    {
      label: "School Settings",
      path: "/dashboard/school-settings",
      icon: SchoolOutlinedIcon,
    },
    ...accountNavigation,
  ],

  teacher: [
    {
      label: "Overview",
      path: "/dashboard",
      icon: DashboardOutlinedIcon,
      end: true,
    },
    {
      label: "Homework",
      path: "/dashboard/homework",
      icon: AssignmentOutlinedIcon,
    },
    {
      label: "Submissions",
      path: "/dashboard/submissions",
      icon: FactCheckOutlinedIcon,
    },
    {
      label: "Parent Messages",
      path: "/dashboard/messages",
      icon: MailOutlineIcon,
    },
    ...accountNavigation,
  ],

  student: [
    {
      label: "Overview",
      path: "/dashboard",
      icon: DashboardOutlinedIcon,
      end: true,
    },
    {
      label: "My Homework",
      path: "/dashboard/homework",
      icon: AssignmentOutlinedIcon,
    },
    {
      label: "My To-do",
      path: "/dashboard/tasks",
      icon: ChecklistOutlinedIcon,
    },
    {
      label: "My Progress",
      path: "/dashboard/progress",
      icon: TrendingUpOutlinedIcon,
    },
    ...accountNavigation,
  ],

  parent: [
    {
      label: "Overview",
      path: "/dashboard",
      icon: DashboardOutlinedIcon,
      end: true,
    },
    {
      label: "Child's Homework",
      path: "/dashboard/child-homework",
      icon: AssignmentOutlinedIcon,
    },
    {
      label: "Child's Progress",
      path: "/dashboard/child-progress",
      icon: TrendingUpOutlinedIcon,
    },
    {
      label: "Messages",
      path: "/dashboard/messages",
      icon: MailOutlineIcon,
    },
    ...accountNavigation,
  ],
};
