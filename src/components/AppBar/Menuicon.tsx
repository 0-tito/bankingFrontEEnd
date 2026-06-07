import type React from "react"
import MenuIcon from "@mui/icons-material/Menu";
import IconButton from "@mui/material/IconButton";

interface menuIconType {
    IconButton: React.ElementType;
    setOpenMenu: React.Dispatch<React.SetStateAction<boolean>>;
}


export default function Menuicon({IconButton, setOpenMenu}: menuIconType) {
    return   <IconButton
            size="large"
            color="inherit"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setOpenMenu(prev => !prev)}
          >
            <MenuIcon sx={{ fontSize: { xs: "1.5rem", sm: "2rem" } }} />
          </IconButton>
}