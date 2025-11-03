import Appbar from "./AppBar.tsx";
import Main from "./Main.tsx";
import Footer from "./Footer.tsx";
import { Box } from "@mui/material";
import theme from "../../../store/themContext.tsx";
import HeaderText from "./HeaderText.tsx";
import FamilyImage from "./FamilyImage.tsx";
import HeroText from "./HeroText.tsx";
import { Outlet } from "react-router-dom";


export default function Landing() {
    return   <>
      <Box justifyContent={"space-between"} sx={{
            width:{xs:"95%", md:"74%"},
            minHeight:"100vh",
            margin: "auto",
            display: "flex",
             padding: 3,
            flexDirection: "column",
            background: theme.customStyles.card.background,
             borderRadius: theme.customStyles.card.borderRadius,
             boxShadow: theme.customStyles.card.boxShadow,
             pt: { xs: 8, md: 10 }, // offsets AppBar height
        }}>
            <HeaderText />
            <FamilyImage />
            <HeroText />
            <Footer />
        </Box>
        <Outlet />
    </> 

}
