import { createTheme, ThemeOptions } from "@mui/material/styles";

const themeOptions: ThemeOptions = {
  palette: {
    primary: {
      main: "rgba(210, 218, 225, 1)",
    },
    secondary: {
      main: "#4159d0",
    },
    background: {
      default: "#f4f6f8",
      paper: "#b4ababff",
    },
    customButton: {
      main: "rgba(225, 187, 60, 1)",
      light: "rgba(200, 231, 228, 1)",
      dark: "rgba(47, 46, 46, 1)",
      focus: "rgba(190, 206, 235, 1)",
      contrastText: "#fff",
    } as any,
    customBlue: {
      main: "rgb(30, 144, 255)",
      contrastText: "#fff",
    } as any,
  },

  // ✅ customStyles must be outside palette
  customStyles: {
    card: {
      background: "linear-gradient(135deg, #fff 0%, #f8f9fa 100%)",
      borderRadius: "16px",
      boxShadow:
        "0 10px 30px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.08)",
    },
    text:{
      gradient: `linear-gradient(45deg, "rgba(210, 218, 225, 1)", "#4159d0"`,
    } 
  } as any,

  typography: {
    fontFamily: "Roboto, sans-serif",
    h6: {
      fontWeight: 600,
    },
  },
};

const theme = createTheme(themeOptions);
export default theme;
