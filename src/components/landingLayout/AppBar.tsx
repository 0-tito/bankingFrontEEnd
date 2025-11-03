import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import theme from '../../../store/themContext';
import MainButton from '../MainButton';
import AuthModal from './AuthModal';
import { useState, useContext, useEffect } from 'react';
import LandingContextProvider from '../../../store/UI-contexts/landingContext';
import { LandingContext } from '../../../store/UI-contexts/landingContext';

export function LoggedOutMessage() {
  return (
    <p>
      You've been logged out.{" "}
      <Link to="/login">Login again</Link>
    </p>
  );
}


export default function Appbar({isActive = false}){
   const  { handleOpenModal, openModal } = useContext(LandingContext)

//    useEffect(() => {
//   console.log("openModal:", openModal);
// }, [openModal]);

    return  <Box sx={{   width:{xs:"100%",md:"100%"}} }  >
      <AppBar  position='fixed'  sx={{
    background: "white",

  }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
        </IconButton>
          
          <Typography variant="h6" component="div"  sx={{ flexGrow: 1 }} fontSize={{xs:"0.7rem",sm:"1.2rem", md:"1.8rem"}}>
            American State Bank
          </Typography>
         <Box display={"flex"} gap={2} alignItems={"center"}>  {
           !openModal  ? <MainButton onClick={() => {
            handleOpenModal()
            }} isActive={isActive} >Login   </MainButton >  : 
          <AuthModal /> 
          }
          <MenuIcon sx={{ color: theme.palette.customButton.main }} />
          </Box>
        </Toolbar>
      </AppBar>
    </Box >

}