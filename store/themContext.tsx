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
    border: {
      default:"#5d5e60ff",
    },
    customButton: {
      main: "rgba(225, 187, 60, 1)",
      light: "rgba(200, 231, 228, 1)",
      dark: "rgba(47, 46, 46, 1)",
      focus: "rgba(190, 206, 235, 1)",
      contrastText: "#fff",
      background : "rgba(255, 215, 0, 0.1",
    } as any,
    customBlue: {
      main: "rgb(30, 144, 255)",
      contrastText: "#fff",
    } as any,
  },


  // ✅ Using your customStyles naming convention
  customStyles: {
    card: {
      background: "linear-gradient(135deg, #bbc3e6ff 0%, #5881b1ff 100%)",
      borderRadius: "16px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
    },
    button: {
      primary: {
        background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)",
        borderRadius: "25px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
      },
      hover: {
        transform: "translateY(-2px)",
        boxShadow: "0 6px 12px rgba(0,0,0,0.3)",
      }
    },
    text: {
      gradient: "#1c66e6ff",
      white: "#ffffffff",
      dark: "#2D3748",
      gray: "#4A5568"
    },
    gridContainer: {
      background: "linear-gradient(135deg, #bdc6edff 0%, #4c99ddff 100%)",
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
