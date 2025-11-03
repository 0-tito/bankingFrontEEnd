import { Box,Typography } from "@mui/material"
import { ArrowForward } from "@mui/icons-material"
import theme from "../../../store/themContext"

export default function HeroText() {
   return   <> 
<Typography
  sx={{
    fontSize: { xs: "0.9rem", sm: "1.1rem", md: "1.3rem" },
    lineHeight: 1.8,
    color: "text.secondary",
    textAlign: "center",
    fontWeight: 400,
    letterSpacing: "0.02em"
  }}
>
  There's a fancy phrase we like to use to set goals for our customers.
  Whether we are talking about saving money, protecting assets, or investing
  in your future — we've got you covered.
</Typography>

   
<Box display="flex" alignItems="center" gap={1}>
  <Typography variant="body1">About Us</Typography>
  <ArrowForward  sx={{
    color: theme.palette.customButton.main
  }}/>
</Box>
      </>   
}