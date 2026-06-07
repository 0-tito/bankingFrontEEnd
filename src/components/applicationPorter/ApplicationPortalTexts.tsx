import { Typography, Box, Button, OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../../store/themContext";

export default function ApplicationPortalTexts() {
    return         <>
        <Typography sx={{
          fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" },
          fontWeight: 700,
          textShadow:theme.customStyles.card.boxShadow,
          color: theme.customStyles.text.white,
        }}> Application Portal </Typography>
        <Typography sx={{
           fontSize: { xs: "1rem", sm: "1rem", md: "2rem" },
          color: theme.customStyles.text.white,
       
        }}>Here you can check your application status, and complete remaining tasks</Typography>
         </>
}