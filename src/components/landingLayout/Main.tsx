import { Box, Typography,Button } from "@mui/material";
import introImage from "../../assets/introFamilyPhoto.jpg"
import { ArrowForward } from "@mui/icons-material";
import theme from "../../../store/themContext";


export default function Main() {
    return <Box display={"flex"} flexDirection={"column"} justifyContent={"space-around"}>
        <Typography variant={"h4"}  fontWeight={"700"} fontSize={{ xs: "1.7rem", sm: "2.3rem", md: "2.8rem" }}>Financial Health</Typography>
        <Box 
            width={{ xs: "90%", md: "80%" }} // responsive width
            height={{ xs: "180px", md: "200px" }} // responsive height

            sx={{
                // For screens smaller than 400px
                "@media (max-width: 470px)": {
                    height: "180px",
                },
                position: "relative",
                ml: "auto",
                overflow: "hidden",
                clipPath: "polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)",
                backgroundColor: "#f5f5f5",

                "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    clipPath: "polygon(25% 0%, 28% 0%, 3% 100%, 0% 100%)", // this narrow polygon acts as a border strip
                    backgroundColor: "black", // border color
                    pointerEvents: "none",
                },
            }}
        >
            <Box
                component="img"
                src={introImage}
                alt="Bank Logo"
                sx={{
                    height: "100%",
                    width: "100%",
                    objectFit: "cover", // fills container without distortion
                  
                    mx: "auto", // centers horizontally
                }}
            /> </Box>
        <Typography fontSize={{ xs: "1.1rem", sm: "1.3rem", md: "1.6rem" }}
            sx={{
                "@media (max-width: 500px)": {
                    fontSize: "1rem"
                },
            }}
        > There"s a fancy phrase we like to use to set goals for our customers.
            Whether we are talking about saving money,protecting assets, or investing in your future,
            we"ve got you covered.
        </Typography>
   
<Box display="flex" alignItems="center" gap={1}>
  <Typography variant="body1">About Us</Typography>
  <ArrowForward  sx={{
    color: theme.palette.customButton.main
  }}/>
</Box>
    </Box>
}

