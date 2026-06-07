import { Box, Typography } from "@mui/material";
import theme from "../../../store/themContext";

export default function Footer() {
  return (
    <Box width={"80%"} display={"flex"} margin={"auto"} gap={"1rem"} justifyItems={"center"} alignItems={"center"}>
      <Box
        sx={{
          width: { xs: "30%", sm: "30%" },
        }}
      >
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: { xs: "2rem", sm: "1.5rem", md:"2rem"},
            letterSpacing: "2px",
            textTransform: "uppercase",
            background:theme.customStyles.card.background,
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          NCUA
        </Typography>
      </Box>

      {/* Right Info Section */}
      <Typography
        sx={{
          width: { xs: "70%", sm: "70%" },
          fontSize: { xs: "0.85rem", sm: "0.95rem", md:"1rem" },
          color:theme.customStyles.text.black,
          lineHeight: 1.4,
          fontWeight:700,
        }}
      >
        Your savings are federally insured to at least $250,000 and backed by the
        full faith and credit of the U.S. Government.
      </Typography>
    </Box>
  );
}
