import { Paper, Typography } from "@mui/material";

function SectionPage({ title }) {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
      }}
    >
      <Typography variant="h4" fontWeight={700}>
        {title}
      </Typography>

      <Typography color="text.secondary" mt={2}>
        {title.toLowerCase()}
      </Typography>
    </Paper>
  );
}

export default SectionPage;
