import { Box, Paper, Stack, Typography, Alert } from "@mui/material";

function DashboardWelcome({ title, description, features }) {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" fontWeight={700}>
          {title}
        </Typography>

        <Typography color="text.secondary" mt={1}>
          {description}
        </Typography>
      </Box>

      {/* Display role-specific features */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 2,
        }}
      >
        {features.map((feature) => (
          <Paper
            key={feature}
            elevation={0}
            sx={{
              p: 3,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 3,
            }}
          >
            <Typography fontWeight={600}>{feature}</Typography>
          </Paper>
        ))}
      </Box>
    </Stack>
  );
}

export default DashboardWelcome;
