"use client";
import { useContext } from "react";

import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Notifications } from "@mui/icons-material";

import { AppBarContext } from "../../../store/UI-contexts/AppBarContext";
import Menuicon from "./Menuicon";
import Logo from "./Logo";
import NotificationsIcon from "./NotificationsIcon";
import { IconButton } from "@mui/material";

export default function MenuAppBar() {
  const {auth,setOpenMenu} = useContext(AppBarContext);

  return (
    <Box sx={{ flexGrow: 1 , position:"relative", zIndex:3500}}  >
      <AppBar
        sx={{
          px: { xs: 1, sm: 2 },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: { xs: 56, sm: 64 },
          }}
        >
          {/* Left: Menu Icon */}
           <Menuicon IconButton={IconButton} setOpenMenu={setOpenMenu}/>
          {/* Center: Logo */}
          <Logo />
          {/* Right: Notifications */}
          <NotificationsIcon disabled={!auth} IconButton={IconButton} NotificationsIcon={Notifications} />
        </Toolbar>
      </AppBar>
    </Box>
  );
}



