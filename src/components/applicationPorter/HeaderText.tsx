import { Typography, Box, Button, OutlinedInput, InputAdornment } from "@mui/material";
import theme from "../../../store/themContext";

export default function HeaderText() {
    return       <>
             <Typography variant="h3" sx={{
            fontWeight:"700px",
            color:theme.customStyles.text.white,
            textShadow:theme.customStyles.card.boxShadow,
          }}> EECU</Typography>
          </>
}