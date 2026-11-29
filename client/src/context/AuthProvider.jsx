import { createContext, useState } from "react";

// Create a shared authentication context
export const AuthContext = createContext(null);

const demoUsers = {
  admin: {
    id: "demo-admin",
    name: "Demo Admin",
    email: "admin@school.com",
    role: "admin",
  },

  teacher: {
    id: "demo-teacher",
    name: "Demo Teacher",
    email: "teacher@school.com",
    role: "teacher",
  },

  student: {
    id: "demo-student",
    name: "Demo Student",
    email: "student@school.com",
    role: "student",
  },

  parent: {
    id: "demo-parent",
    name: "Demo Parent",
    email: "parent@school.com",
    role: "parent",
  },
};

function AuthProvider({ children }) {
  // Store the currently logged-in user
  const [user, setUser] = useState(null);

  // Temporary login for frontend demonstration
  function loginDemo(role) {
    const selectedUser = demoUsers[role];

    if (!selectedUser) {
      return;
    }

    setUser(selectedUser);
  }

  // Clear user information during logout
  function logout() {
    setUser(null);
  }

  const authValue = {
    user,
    isAuthenticated: Boolean(user),
    loginDemo,
    logout,
  };

  return (
    <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
  );
}

export default AuthProvider;
