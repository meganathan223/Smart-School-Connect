import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#3157D5",
    },

    secondary: {
      main: "#16A085",
    },

    background: {
      default: "#F6F8FC",
      paper: "#FFFFFF",
    },
  },

  typography: {
    fontFamily: "Arial, sans-serif",

    h1: {
      fontWeight: 700,
    },

    h2: {
      fontWeight: 700,
    },

    h4: {
      fontWeight: 700,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },
});

export default theme;