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
} from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { navigationByRole } from "../config/navigation";
import useAuth from "../hooks/useAuth";

function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Get menu items for the current user's role
  const navigationItems = navigationByRole[user?.role] || [];

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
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

                    // Active tab uses the same color as Get Started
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
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default AppLayout;
