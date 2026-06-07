import { Outlet } from "react-router-dom";
import { Box } from "@mui/material";

import AppBarContextProvider from "../../../store/UI-contexts/AppBarContext";
import MenuContextProvider from "../../../store/UI-contexts/menuContext";
// import ReuseableModalProvider from "../../../store/UI-contexts/ReuseAbleModalContxt.tsx";
import MenuAppBar from "../AppBar/MenuAppBar.tsx";
import ReuseableModalProvider  from "../../../store/UI-contexts/ReuseableModalContext.tsx";
import Nav from "../Nav/Nav.tsx";
export default function HomeLayout() {

    return <AppBarContextProvider>
        <ReuseableModalProvider>
        <MenuContextProvider>
            <MenuAppBar />
            <Box  sx={{
                width: "100%",
                pt: { xs: 8, sm: 8, md: 8 }
            }}>
                  <Nav />
                <Outlet /> 
            </Box>
        </MenuContextProvider>
        </ReuseableModalProvider>
    </AppBarContextProvider>
    
}