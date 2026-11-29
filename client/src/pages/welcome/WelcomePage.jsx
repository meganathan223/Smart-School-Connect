import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  Paper,
  Chip,
} from "@mui/material";

import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import AutoStoriesOutlinedIcon from "@mui/icons-material/AutoStoriesOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { Link } from "react-router-dom";

import schoolIllustration from "../../assets/images/school-connect-hero.png";

import styles from "./WelcomePage.module.css";

function WelcomePage() {
  return (
    <Box component="main" className={styles.page}>
      {/* Decorative background shape */}
      <Box className={styles.backgroundGlow} aria-hidden="true" />

      <Container maxWidth="lg" className={styles.container}>
        {/* Header */}
        <Box component="header" className={styles.header}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box className={styles.brandIcon}>
              <SchoolOutlinedIcon />
            </Box>

            <Typography className={styles.brandName}>
              Smart School Connect
            </Typography>
          </Stack>

          <Button
            component={Link}
            to="/login"
            variant="outlined"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Sign In
          </Button>
        </Box>

        {/* Hero section */}
        <Box component="section" className={styles.hero}>
          {/* Left content */}
          <Box className={styles.heroContent}>
            <Chip
              icon={<SchoolOutlinedIcon />}
              label="A smarter way to stay connected"
              color="primary"
              variant="outlined"
              className={styles.eyebrow}
            />

            <Typography component="h1" className={styles.heroTitle}>
              Connecting <span>Classrooms</span> Empowering{" "}
              <span>Learning</span>
            </Typography>

            <Typography className={styles.heroDescription}>
              Connect teachers, students and parents. Manage homework, track
              learning progress and stay updated in one simple platform.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              className={styles.heroActions}
            >
              <Button
                component={Link}
                to="/login"
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
              >
                Get Started
              </Button>
            </Stack>
          </Box>

          {/* Right illustration */}
          <Box className={styles.heroVisual}>
            <Box className={styles.visualGlow} aria-hidden="true" />

            {/* Main school image */}
            <Box className={styles.imageFrame}>
              <img
                src={schoolIllustration}
                alt="School campus illustration with books and learning materials"
                className={styles.heroImage}
              />
            </Box>

            {/* Small floating educational icons */}
            <Box
              className={`${styles.iconBadge} ${styles.schoolBadge}`}
              aria-hidden="true"
            >
              <SchoolOutlinedIcon />
            </Box>

            <Box
              className={`${styles.iconBadge} ${styles.bookBadge}`}
              aria-hidden="true"
            >
              <MenuBookOutlinedIcon />
            </Box>

            <Box
              className={`${styles.iconBadge} ${styles.sparkleBadge}`}
              aria-hidden="true"
            >
              <AutoAwesomeOutlinedIcon />
            </Box>

            {/* Small floating information card */}
            <Paper elevation={0} className={styles.infoCard}>
              <Box className={styles.infoCardIcon}>
                <AutoStoriesOutlinedIcon />
              </Box>

              <Box>
                <Typography fontWeight={700} variant="body2">
                  Connected Learning
                </Typography>
              </Box>
            </Paper>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default WelcomePage;
