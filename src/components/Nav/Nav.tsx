import {
  Box,
  Grid,
  Typography,
} from "@mui/material";
import { useContext } from "react";
import MenuItem from "./MenuItem";
import { MenuContext } from "../../../store/UI-contexts/menuContext";
import { AppBarContext } from "../../../store/UI-contexts/AppBarContext";
import theme from "../../../store/themContext";


import BackDrop from "../BackDrop";


export default function Nav() {
  const { handleAddClick, menuItems } = useContext(MenuContext);
  const { openMenu, setOpenMenu, auth } = useContext(AppBarContext);

  return (
    <>
    <BackDrop open={openMenu} closeBackDrop={() => setOpenMenu(false)}>
  {/* Sliding Nav */}
  <Box
    onClick={(e) => e.stopPropagation()}
    sx={{
      position:"relative",
      top: "4rem",
      left: 0,
      gap: "14px",
      width: { xs: "45%", sm: "40%", md: "20%" },
      bgcolor: "grey.100",
      p: { xs: 2, sm: 3 },
      borderTopRightRadius: theme.customStyles.card.borderRadius,
      borderBottomRightRadius: theme.customStyles.card.borderRadius,
      boxShadow: "0px 0px 25px rgba(0,0,0,0.35)",
      overflowY: "auto",
      /* --- ANIMATION --- */
      transform: openMenu ? "translateX(0)" : "translateX(-140%)",
      transition: openMenu
        ? "transform 0.45s cubic-bezier(0.25, 1.25, 0.5, 1.0)"
        : "transform 0.35s ease-in",

      opacity: openMenu ? 1 : 0.7,
    }}
  >
    {/* AUTH MESSAGE */}
    {!auth && (
      <Grid item xs={12}>
        <Typography
          sx={{
            fontSize: "1.1rem",
            fontWeight: 700,
            bgcolor: "error.light",
            color: "error.contrastText",
            p: 1.2,
            borderRadius: 2,
            textAlign: "center",
            mb: 1,
            boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
            animation: openMenu
              ? "fadeIn 0.5s ease-out forwards"
              : "none",
            "@keyframes fadeIn": {
              from: { opacity: 0, transform: "translateY(-10px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          Unable to Login — Please Sign In
        </Typography>
      </Grid>
    )}

    {/* MENU ITEMS */}
    {menuItems.map((item) => (
      <MenuItem
        key={item.id}
        rowNumber={item.id}
        menuItemText={item.text}
        handleAddClick={handleAddClick}
        iconIsActive={item.iconIsActive}
        Icon={item.icon}
        disabled={item.requiresAuth && !auth}
      />
    ))}

    {/* FOOTER TEXT */}
    <Grid item xs={12} sx={{ mt: 3 }}>
      {!auth && (
        <Typography
          sx={{
            fontSize: "0.85rem",
            fontWeight: 500,
            color: "grey.700",
            textAlign: "center",
            opacity: 0.9,
            animation: openMenu
              ? "fadeInUp 0.6s ease-out forwards"
              : "none",
            "@keyframes fadeInUp": {
              from: { opacity: 0, transform: "translateY(10px)" },
              to: { opacity: 1, transform: "translateY(0)" },
            },
          }}
        >
          Last visit • Oct 7, 2025 • 9:23 PM
        </Typography>
      )}
    </Grid>
  </Box>
</BackDrop>

    </>
  );
}
