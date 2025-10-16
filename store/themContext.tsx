// theme.ts
import { createTheme, ThemeOptions } from "@mui/material/styles";

const themeOptions: ThemeOptions = {
  palette: {
    primary: {
      main:  "rgba(210, 218, 225, 1)",
    },
    secondary: {
      main:  "#4159d0",
    },
    background: {
      default: "#f4f6f8",
      paper: "#fff",
    },

    // ✅ Your custom colors
    customButton: {
      main: "rgba(225, 187, 60, 1)",
      light: "rgba(200, 231, 228, 1)",
      dark: "rgba(47, 46, 46, 1)",
      contrastText: "#fff",
    } as any,

    customBlue: {
      main: "rgb(30, 144, 255)",
      contrastText: "#fff",
    } as any,
  },

  typography: {
    fontFamily: "Roboto, sans-serif",
    h6: {
      fontWeight: 600,
    },
  },
};

const theme = createTheme(themeOptions);
console.log(theme)
export default theme;

