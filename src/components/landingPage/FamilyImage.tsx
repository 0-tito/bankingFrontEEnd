import { Box } from "@mui/material"
import introImage from "../../assets/introFamilyPhoto.jpg"

 
export default function FamilyImage(){
          return  <Box 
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
}