import { Button, Typography } from "@mui/material";
import theme from "../../../store/themContext";


interface type {
  onClick: () => void;
  loading: boolean;
}

export default function RegisterButton({ onClick,loading } : type) {
  return (
    <Button
      fullWidth
          loading={loading}
          loadingPosition="end"
      onClick={onClick}
      variant="contained"
      sx={{
        py: 2,
        borderRadius: 3,
        fontSize: { xs: "1rem", md: "1.1rem" },
        fontWeight: 700,
        background: "black",
        boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
        "&:hover": {
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          transform: "translateY(-2px)",
          background: `linear-gradient(45deg, ${theme.palette.primary.dark}, ${theme.palette.primary.main})`,
        },
        transition: "all 0.3s ease",
      }}
    >
     {!loading && <Typography color="white">yes, register my private device</Typography> }  
    </Button>
  );
}
