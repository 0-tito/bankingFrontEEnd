import { Box } from "@mui/material";
import LoginLogoutSwitch from "./LoginLogoutSwitch";

interface notificationType {
    IconButton: React.ElementType;
    NotificationsIcon: React.ElementType;
    disabled: boolean;
}

export default function NotificationsIcon({IconButton,NotificationsIcon, disabled = false} : notificationType) {
    return   <Box display={"flex"} flexDirection={"row"}>
           <LoginLogoutSwitch /> 
     <IconButton
            size="large"
            color="inherit"
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",

            ...(disabled
            ? {
                opacity: 0.5,
                pointerEvents: "none",
                cursor: "not-allowed",
              }
            : {
                cursor: "pointer",
                "&:hover": {
                  backgroundColor: "grey.300",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                }
              }),
            }}
          >
            <NotificationsIcon sx={{ fontSize: { xs: "1.5rem", sm: "2rem" } }} />
          </IconButton> 
          </Box> 
}