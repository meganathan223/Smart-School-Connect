import { useState } from "react";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";

import { Link, useNavigate } from "react-router-dom";

import useAuth from "../../hooks/useAuth";

function LoginPage() {
  const navigate = useNavigate();

  const { loginDemo } = useAuth();

  // Default demo role
  const [role, setRole] = useState("teacher");

  function handleLogin(event) {
    event.preventDefault();

    loginDemo(role);

    navigate("/dashboard");
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 430,
          p: { xs: 3, sm: 4 },
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Stack spacing={3}>
          <Box sx={{ textAlign: "center" }}>
            <SchoolOutlinedIcon color="primary" sx={{ fontSize: 48 }} />

            <Typography variant="h5" fontWeight={700}>
              Welcome Back
            </Typography>

            <Typography color="text.secondary">Smart School Connect</Typography>
          </Box>

          <Box component="form" onSubmit={handleLogin}>
            <Stack spacing={2}>
              <TextField label="Email Address" type="email" fullWidth />

              <TextField label="Password" type="password" fullWidth />

              <FormControl fullWidth>
                <InputLabel id="demo-role-label">Select Demo Role</InputLabel>

                <Select
                  labelId="demo-role-label"
                  value={role}
                  label="Select Demo Role"
                  onChange={(event) => setRole(event.target.value)}
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="teacher">Teacher</MenuItem>
                  <MenuItem value="student">Student</MenuItem>
                  <MenuItem value="parent">Parent</MenuItem>
                </Select>
              </FormControl>

              <Button type="submit" variant="contained" size="large" fullWidth>
                Continue to Dashboard
              </Button>
            </Stack>
          </Box>

          <Button component={Link} to="/" color="inherit">
            Back to Home
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
}

export default LoginPage;
