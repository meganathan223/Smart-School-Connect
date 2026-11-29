import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Stack,
} from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Link } from "react-router-dom";

function WelcomePage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="lg">
        {/* Top navigation */}
        <Box
          component="header"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            py: 3,
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <SchoolOutlinedIcon color="primary" fontSize="large" />

            <Typography variant="h6" fontWeight={700}>
              Smart School Connect
            </Typography>
          </Stack>

          <Button component={Link} to="/login">
            Sign In
          </Button>
        </Box>

        {/* Welcome content */}
        <Box
          sx={{
            minHeight: "75vh",
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.2fr 0.8fr",
            },
            alignItems: "center",
            gap: 4,
            py: 5,
          }}
        >
          <Stack spacing={3}>
            <Typography
              variant="overline"
              color="primary.main"
              fontWeight={700}
            >
              SMART SCHOOL CONNECT
            </Typography>

            <Typography variant="h2" sx={{ fontSize: { xs: 36, md: 52 } }}>
              One platform.
              <br />A connected school.
            </Typography>

            <Typography color="text.secondary" variant="h6">
              Connect teachers, students and parents. Manage homework, track
              progress and stay updated in one place.
            </Typography>

            <Box>
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
              >
                Get Started
              </Button>
            </Box>
          </Stack>

          {/* Introduction card */}
          <Paper
            elevation={0}
            sx={{
              p: 4,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 4,
              textAlign: "center",
            }}
          >
            <SchoolOutlinedIcon sx={{ fontSize: 80 }} color="primary" />

            <Typography variant="h5" fontWeight={700} mt={2}>
              Your School Workspace
            </Typography>

            <Typography color="text.secondary" mt={1}>
              A centralized place for school activities, homework and
              communication.
            </Typography>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

export default WelcomePage;
