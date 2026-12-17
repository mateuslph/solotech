"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#285943" },
    secondary: { main: "#8a6d3b" },
    background: { default: "#f5f7f4", paper: "#ffffff" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Arial, Helvetica, sans-serif',
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
  },
});

export default theme;
