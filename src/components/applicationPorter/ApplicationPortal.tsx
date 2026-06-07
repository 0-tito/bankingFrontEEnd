import { Typography, Box, Button, OutlinedInput, InputAdornment, useMediaQuery } from "@mui/material";
import theme from "../../../store/themContext";
import HeaderText from "./HeaderText";
import ApplicationPortalTexts from "./ApplicationPortalTexts";
import ApplicationPortalForm from "./ApplicationPortalForm";
import Footer from "./Footer";

export default function ApplicationPortal() {
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));


  if (!isDesktop) {
    return (
      <Box display={"flex"} flexDirection={"column"} minHeight={"100vh"} sx={{
        alignItems: "center",
        background: theme.customStyles.card.background,
        justifyContent: "space-between"
      }}>
        <Box sx={{ marginBottom: "1rem" }} height={"10vh"}>
          <HeaderText />
        </Box>
        <Box display={"flex"} flexDirection={"column"} height={"15vh"} alignItems={"center"} sx={{ marginBottom: "1rem" }}
          width={"85%"}>
          <ApplicationPortalTexts />
        </Box>

        <Box width={"90%"} height={"50vh"}>
          <ApplicationPortalForm />
        </Box>
        <Box width={"100%"} height={"17vh"} display={"flex"} flexDirection={"row"}
          sx={{
            backgroundColor: theme.palette.primary.main,
            alignItems: "center",
            justifyItems: "center"
          }}>
          <Footer />
        </Box>
      </Box>
    )
  }



  // Desktop version
  if (isDesktop) {
    return (
      <Box minHeight="100vh" display="flex" flexDirection="column"
        sx={{
          background: theme.customStyles.card.background,
        }}
      >
        {/* Header */}
        <Box
          sx={{
            height: "12vh", display: "flex", alignItems: "center", justifyContent: "center",
            mb: 2,
          }}
        >
          <HeaderText />
        </Box>

        {/* Main Content Wrapper */}
        <Box sx={{
          flexGrow: 1, display: "flex", px: 6, py: 3, gap: 3,
        }}
        >
          {/* Left Section / Intro */}
          <Box sx={{
            width: "35%", p: 3, borderRadius: "16px", background: "rgba(255,255,255,0.15)",
            boxShadow: theme.customStyles.card.boxShadow, backdropFilter: "blur(8px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
          >
            <ApplicationPortalTexts />
          </Box>

          {/* Form Section */}
          <Box
            sx={{
              width: "50%",
              background: "white",
              borderRadius: "16px",
              boxShadow: theme.customStyles.card.boxShadow,
              p: 4,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <ApplicationPortalForm />
          </Box>
        </Box>

        {/* Footer */}
        <Box
          width="100%"
          height="12vh"
          display="flex"
          alignItems="center"
          justifyContent="center"
          sx={{
            backgroundColor: theme.palette.primary.main,
            mt: 3,
          }}
        >
          <Footer />
        </Box>
      </Box>
    );
  }
}
