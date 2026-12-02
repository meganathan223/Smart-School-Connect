import AppRoutes from "./routes/AppRoutes";

import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { getCurrentUser } from "./features/auth/authThunks";

function App() {
  const dispatch = useDispatch();

  // Check whether the user is already logged in
  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  return <AppRoutes />;
}

export default App;
