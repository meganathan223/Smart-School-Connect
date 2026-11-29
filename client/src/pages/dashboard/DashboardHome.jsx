import { Box, Typography, Paper, Stack, Alert } from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";

function DashboardHome() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={700}>
          Dashboard Overview
        </Typography>

        <Typography color="text.secondary" mt={1}>
          Welcome to your Smart School Connect workspace.
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: 4,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Stack spacing={2} sx={{ alignItems: "center" }}>
          <DashboardIcon color="primary" sx={{ fontSize: 42 }} />

          <Typography variant="h5" fontWeight={700}>
            Your dashboard is ready!
          </Typography>
        </Stack>
      </Paper>
    </Stack>
  );
}

export default DashboardHome;
