import { Box, Paper, Typography, Alert, Stack } from "@mui/material";

function ModulePage({ title, description }) {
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

      <Paper
        elevation={0}
        sx={{
          p: 3,
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 3,
        }}
      >
        <Alert severity="info">
          The {title} module is part of upcoming development work.
        </Alert>
      </Paper>
    </Stack>
  );
}

export default ModulePage;
