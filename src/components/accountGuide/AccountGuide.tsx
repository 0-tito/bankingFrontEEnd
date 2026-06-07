import { Box, Typography, useMediaQuery } from "@mui/material";
import { CheckCircle, Savings, Lock } from "@mui/icons-material";
import theme from "../../../store/themContext";
import MainButton from "../MainButton";
import { Outlet, useLocation } from "react-router-dom";

export default function AccountGuide() {
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const location = useLocation();

  // If we are inside a nested route, show ONLY the Outlet
  const showOutlet =
    location.pathname.includes("accountGuide/") &&
    !location.pathname.endsWith("accountGuide");

  if (showOutlet) {
    return (
      <Box sx={{ width: "100%", minHeight:"100vh", background: theme.customStyles.card.background }}>
        <Outlet />
      </Box>
    );
  }

  const sections = [
    {
      icon: <CheckCircle size={48} />,
      title: "Create a Checking Account",
      text: "A checking account gives you easy access to your money for daily transactions, payments, and transfers. Ideal for managing everyday finances.",
      btn: "Open Checking Account",
    },
    {
      icon: <Savings size={48} />,
      title: "Create a Savings Account",
      text: "A savings account helps you securely store money while earning interest over time. Perfect for building financial stability and future planning.",
      btn: "Open Savings Account",
    },
    {
      icon: <Lock size={48} />,
      title: "Open a Certificate of Deposit (CD)",
      text: "A Certificate of Deposit lets you lock in a fixed interest rate for a set period. It’s ideal for long-term saving with guaranteed returns.",
      btn: "Open Certificate of Deposit",
    },
  ];

  if (!isDesktop) {
    return (
      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        sx={{ background: theme.customStyles.card.background, p: 2 }}
      >
        {sections.map((sec, i) => (
          <Box
            key={i}
            sx={{
              width: "92%",
              mb: 3,
              p: 3,
              borderRadius: "16px",
              background: "rgba(255,255,255,0.15)",
              boxShadow: theme.customStyles.card.boxShadow,
              backdropFilter: "blur(8px)",
              textAlign: "center",
            }}
          >
            <Box mb={1} color={theme.palette.primary.main}>
              {sec.icon}
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
              {sec.title}
            </Typography>
            <Typography sx={{ mb: 2, opacity: 0.9 }}>{sec.text}</Typography>
            <MainButton isActive="true">{sec.btn}</MainButton>
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        p: 6,
        display: "flex",
        flexDirection: "column",
        background: theme.customStyles.card.background,
      }}
    >
      <Typography
        variant="h4"
        sx={{ textAlign: "center", fontWeight: 700, mb: 4 }}
      >
        Choose the Right Account for You
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 4,
        }}
      >
        {sections.map((sec, i) => (
          <Box
            key={i}
            sx={{
              p: 4,
              borderRadius: "20px",
              background: "rgba(255,255,255,0.2)",
              boxShadow: theme.customStyles.card.boxShadow,
              backdropFilter: "blur(10px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <Box mb={2} color={theme.palette.primary.main}>
              {sec.icon}
            </Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
              {sec.title}
            </Typography>
            <Typography sx={{ opacity: 0.9, mb: 3 }}>{sec.text}</Typography>
            <MainButton isActive="true">{sec.btn}</MainButton>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

