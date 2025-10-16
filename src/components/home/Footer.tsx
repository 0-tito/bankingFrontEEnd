import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import { Typography, Button } from "@mui/material";
import theme from "../../../store/themContext";

export default function Footer() {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: theme.palette.primary.main,
        borderTop: "1px solid rgba(0,0,0,0.05)",
        boxShadow: `
          0px -2px 8px rgba(0, 0, 0, 0.05),
          0px -8px 16px rgba(0, 0, 0, 0.08)
        `,
        backgroundImage: `linear-gradient(to top right, #d8e2e194, ${theme.palette.secondary.main})`,
        transition: "all 0.3s ease-in-out",
        py: 3,
      }}
    >
      <Grid container spacing={2} justifyContent="center" alignItems="center">
        {/* Left Icon */}
        <Grid item xs={3} display="flex" justifyContent="center">
          <BorderColorIcon sx={{ fontSize: { xs: 20, sm: 26, md: 32 }, color: "primary.main" }} />
        </Grid>

        {/* Right Text + Button */}
        <Grid item xs={9}>
          <Box
            display="flex"
            flexDirection="column"
            justifyContent="center"
            alignItems="center"
            textAlign="center"
          >
            <Typography fontSize={{ xs: "1.2rem", md: "2rem" }} fontWeight={700} color="text.primary">
              Apply for a Checking Account
            </Typography>
            <Typography color="text.secondary" fontSize={{ xs: "0.9rem", sm: "1rem" }}>
              You won't have monthly fees — you can earn interest.
            </Typography>
            <Typography color="text.secondary">
              Access all our digital tools for free.
            </Typography>

            {/* ✅ Button now shows up */}
            <Button
              variant="contained"
              color="primary"
              sx={{
                mt: 2,
                borderRadius: 3,
                textTransform: "none",
                fontWeight: 600,
                bgcolor: theme.palette.customButton.main,
                px: 3,
                py: 1,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                "&:hover": {
                  boxShadow: "0 6px 14px rgba(0,0,0,0.2)",
                },
              }}
            >
              Explore Checking
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

