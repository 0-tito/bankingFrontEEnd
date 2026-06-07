import React from 'react';
import {
  Grid,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  useTheme,
  useMediaQuery
} from '@mui/material';

import theme from '../../../store/themContext';

import CarD from './Card';
import UserName from './UserName';
import CustomizeHomeBtn from './customizeHomeBtn';
import HeaderText from './HeaderText';


export default function Home() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  // Mobile version (default)
  if (!isDesktop) {
    return (
      <Box sx={{
        p: 2,
        background:theme.customStyles.card.background,
        minHeight: '100vh'
      }}>
        <Grid container sx={{ minHeight: '100vh', }}  justifyContent={"space-between"}>
          {/* Row 1 - 20% height */}
          <Grid item xs={12} sx={{ height: '20%' }}>
            <Box sx={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid black',
              borderRadius: "10px",
              padding: "10px",
              marginBottom:"1rem",
            }}>
               <HeaderText  isDeskTop={false}/>
            </Box>
          </Grid>

          {/* Row 2 - 10% height */}
          <Grid item xs={12} sx={{ height: '10%',  width : "100%"}}>
            <Box sx={{ display: 'flex', width:"100%", justifyContent: 'flex-end', height: '100%', alignItems: 'center' }}>
        <CustomizeHomeBtn isDeskTop={false}> customize home screen </CustomizeHomeBtn>
            </Box>
          </Grid>

          {/* Row 3 - 12% height */}
          <Grid item xs={12} sx={{ height: '100px', display: 'flex', alignItems: 'center' }}>
         <UserName name="CARISSA" isDeskTop={false}/>
          </Grid > 
          <Box  width={"100%"} 
          display={"flex"} flexDirection={"column"} 
          bgcolor={theme.palette.background.default} height={"fit-content"} padding={"10px"}
          borderRadius={"10px"}
             border={`2px solid darkgrey`}>
            <CarD height='75' text='Don"t have an account?' btnText='open an account'  isDeskTop={false} />
            <CarD height='60' text='check and complete tasks' btnText='open application portal' isDeskTop={false} />
            <CarD height='50' text='Sign Up for Online Statements' btnText='signUp' isDeskTop={false} />
            </Box>
        </Grid>
      </Box>
    );
  }


  // Desktop version
  return (
    <Box sx={{
      p: 4,
      background: theme.customStyles.card.background,
      minHeight: '100vh'
    }}>

      <Grid container sx={{ height: '100%' }} spacing={3}>
        {/* Row 1 - 20% height */}
        <Grid item xs={12} sx={{ height: '20%' }}>
          <Box sx={{
            display: 'flex',
            width: '100%',
            height: '100%',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <HeaderText isDeskTop={true} />
            </Box>
          <CustomizeHomeBtn isDeskTop={true}> customize home screen </CustomizeHomeBtn>
          </Box> 
        </Grid>

          <Box marginBottom={"3rem"} display={"flex"} alignItems={"center"}> 
          <UserName name="CARISSA" isDeskTop={true}/>
         </Box>
        {/* Cards Row - 68% height (3 cards side by side) */}
        <Grid item xs={12} sx={{ height: '68%' }}>
          <Grid container spacing={4} sx={{ height: '100%' }}>
             <CarD height='75' text='Don"t have an account?' btnText='open an account' isDeskTop={true}/>
            <CarD height='60' text='check and complete tasks' btnText='open application portal' isDeskTop={true} />
            <CarD height='50' text='Sign Up for Online Statements' btnText='signUp' isDeskTop={true}/>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}
