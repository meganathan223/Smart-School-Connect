import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Paper,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Alert,
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { navigationByRole } from "../config/navigation";
import { logoutUser } from "../features/auth/authThunks";

function AppLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Get the logged-in user from Redux
  const user = useSelector((state) => state.auth.user);

  // Store logout error, if any
  const [logoutError, setLogoutError] = useState("");

  // Get menu items for the current user's role
  const navigationItems = navigationByRole[user?.role] || [];

  // Handle logout using Redux thunk
  async function handleLogout() {
    setLogoutError("");

    try {
      await dispatch(logoutUser()).unwrap();

      // Navigate to login after successful logout
      navigate("/login", { replace: true });
    } catch (error) {
      setLogoutError(
        typeof error === "string" ? error : "Logout failed. Please try again.",
      );
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      {/* Application header */}
      <AppBar
        position="static"
        elevation={0}
        color="inherit"
        sx={{
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar>
          <SchoolIcon color="primary" sx={{ mr: 1 }} />

          <Typography variant="h6" fontWeight={700}>
            Smart School Connect
          </Typography>

          <Box sx={{ flexGrow: 1 }} />

          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box sx={{ textAlign: "right" }}>
              <Typography fontWeight={600} variant="body2">
                {user?.name}
              </Typography>

              <Typography
                color="text.secondary"
                variant="caption"
                sx={{ textTransform: "capitalize" }}
              >
                {user?.role}
              </Typography>
            </Box>

            <Button
              onClick={handleLogout}
              startIcon={<LogoutIcon />}
              color="inherit"
            >
              Sign Out
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>

      {/* Sidebar and page content */}
      <Box
        sx={{
          maxWidth: 1440,
          mx: "auto",
          p: { xs: 2, md: 3 },
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 3,
        }}
      >
        {/* Dynamic sidebar */}
        <Paper
          component="aside"
          elevation={0}
          sx={{
            width: { xs: "100%", md: 250 },
            flexShrink: 0,
            p: 1,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 3,
          }}
        >
          <Typography
            variant="overline"
            sx={{ px: 2, color: "text.secondary" }}
          >
            {user?.role} MENU
          </Typography>

          <List>
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <ListItemButton
                  key={item.path}
                  component={NavLink}
                  to={item.path}
                  end={item.end}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    color: "text.secondary",
                    transition: "all 0.2s ease",

                    "&.active": {
                      bgcolor: "primary.main",
                      color: "common.white",
                      boxShadow: "0 5px 14px rgba(49, 87, 213, 0.18)",
                    },

                    "&.active .MuiListItemIcon-root": {
                      color: "common.white",
                    },

                    "&:hover": {
                      bgcolor: "action.hover",
                    },

                    "&.active:hover": {
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    <Icon />
                  </ListItemIcon>

                  <ListItemText primary={item.label} />
                </ListItemButton>
              );
            })}
          </List>
        </Paper>

        {/* Selected child route appears here */}
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          {logoutError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {logoutError}
            </Alert>
          )}

          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default AppLayout;
