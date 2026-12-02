import { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
} from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

import { Link, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";

import { loginUser } from "../../features/auth/authThunks";
import { clearAuthError } from "../../features/auth/authSlice";

import schoolIllustration from "../../assets/images/school-connect-hero.png";

function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get authentication state from Redux
  const { loading, error } = useSelector((state) => state.auth);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Handle login
  async function handleLogin(event) {
    event.preventDefault();

    dispatch(clearAuthError());

    try {
      const result = await dispatch(loginUser({ email, password })).unwrap();

      // Get the logged-in user's role
      const role = result.data.user.role;

      // Redirect to the existing dashboard route
      navigate("/dashboard");
    } catch (error) {
      console.log("Login failed:", error.message);
    }
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "background.default",
        p: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1050,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 4,
          overflow: "hidden",
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          boxShadow: "0 12px 40px rgba(30, 50, 90, 0.06)",
        }}
      >
        {/* LEFT SECTION - LOGIN FORM */}
        <Box
          sx={{
            p: { xs: 3, sm: 5, md: 6 },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Stack spacing={3}>
            {/* Logo and heading */}
            <Box>
              <SchoolOutlinedIcon
                color="primary"
                sx={{ fontSize: 42, mb: 1 }}
              />

              <Typography variant="h4" fontWeight={700}>
                Welcome Back
              </Typography>

              <Typography color="text.secondary" mt={1}>
                Sign in to continue to Smart School Connect.
              </Typography>
            </Box>

            {/* Login form */}
            <Box component="form" onSubmit={handleLogin}>
              <Stack spacing={2.5}>
                <TextField
                  label="Email Address"
                  type="email"
                  fullWidth
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) dispatch(clearAuthError());
                  }}
                />

                <TextField
                  label="Password"
                  type="password"
                  fullWidth
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (error) dispatch(clearAuthError());
                  }}
                />

                {/* Backend login error */}
                {error && <Alert severity="error">{error}</Alert>}

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={loading}
                  sx={{
                    py: 1.4,
                    fontWeight: 600,
                    textTransform: "none",
                    borderRadius: 2,
                  }}
                >
                  {loading ? "Signing in..." : "Continue to Dashboard"}
                </Button>
              </Stack>
            </Box>

            <Button
              component={Link}
              to="/"
              color="inherit"
              sx={{ alignSelf: "flex-start" }}
            >
              Back to Home
            </Button>
          </Stack>
        </Box>

        {/* RIGHT SECTION - ILLUSTRATION AND CAPTIONS */}
        <Box
          sx={{
            bgcolor: "#EEF3FF",
            p: { xs: 3, sm: 4, md: 5 },
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: 2,
            minHeight: { xs: 400, md: 560 },
          }}
        >
          <SchoolOutlinedIcon color="primary" sx={{ fontSize: 80, mb: 1 }} />
          <Typography variant="h5" fontWeight={700} color="primary.dark">
            Your School Workspace
          </Typography>

          {/* Welcome page illustration */}
          <Box
            component="img"
            src={schoolIllustration}
            alt="School campus illustration with books and learning materials"
            sx={{
              width: "100%",
              maxWidth: 390,
              maxHeight: 320,
              objectFit: "contain",
              mixBlendMode: "multiply",
              mt: 2,
            }}
          />

          <Typography variant="body2" fontWeight={600} color="primary.main">
            Connecting Classrooms. Empowering Learning.
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

export default LoginPage;
