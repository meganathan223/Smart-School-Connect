import { Box, Typography, Button } from "@mui/material";

import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        p: 3,
      }}
    >
      <Box>
        <Typography variant="h2" fontWeight={700}>
          404
        </Typography>

        <Typography variant="h5">Page Not Found</Typography>

        <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>
          Go Home
        </Button>
      </Box>
    </Box>
  );
}

export default NotFoundPage;
