import { BorderBottom, Padding } from "@mui/icons-material";
import { Grid, Card, CardContent, Typography, Button, Box } from "@mui/material";
import theme from "../../../store/themContext";
import { useNavigate } from 'react-router-dom';

interface CardPropsTyoe {
  text: string;
  btnText: string;
  height: string
  isDeskTop: boolean;
}



export default function CarD({ text, btnText, height, isDeskTop = true }: CardPropsTyoe) {

    const navigate = useNavigate();

  // mobile version
const mobile = {
  cardStyle: {
      height: `30%`,
    fontWeight: 'bold',
    textTransform: 'none',
    fontSize: '1rem',
  },
  cardContentStyle: {
    height: "100%",
    display: 'flex',
    flexDirection: 'column',
     Padding:"20px",
  },
  typographyStyle: {
    fontWeight: 'bold',
    color:theme.customStyles.text.dark,
    fontSize: '1.1rem'
  },
  buttonStyle: {
     color: theme.palette.customButton.main,
     width:"fit-content",
    fontWeight: 'bold',
    textTransform: 'none',
    fontSize: '1rem',
    padding: '8px 16px',
    paddingBottom: "5px",
    '&:hover': {
      backgroundColor: 'rgba(255, 215, 0, 0.2)',
      transform: 'translateY(-2px)',
    },
    transition: 'all 0.3s ease'
  }
}


// deskTop version
const deskTop = {
   cardStyle : {
  boxShadow: '0 12px 40px rgba(9, 6, 6, 0.15)',
  borderRadius: '20px',
  background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
  border: '1px solid rgba(255,255,255,0.3)',
  backdropFilter: 'blur(10px)',
  transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.03)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
  } },
  cardContentStyle : {
            p: 4,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between'
  },
  typographyStyle : {
            fontWeight: 'bold',
          mb: 3,
          color: '#2D3748'
  },
  buttonStyle : {
              color: '#D97706',
            fontWeight: 'bold',
            textTransform: 'none',
            fontSize: '1.1rem',
            padding: '12px 24px',
            backgroundColor: 'rgba(255, 215, 0, 0.1)',
            borderRadius: '25px',
            alignSelf: 'flex-start',
            '&:hover': {
              backgroundColor: 'rgba(255, 215, 0, 0.2)',
              transform: 'translateY(-3px)',
            },
            transition: 'all 0.3s ease'
  }
}

  return <Grid item xs={4} sx={{ height: '100%' }}>
    <Box sx={
      !isDeskTop ? mobile.cardStyle : deskTop.cardStyle
    }>
      <Box sx={!isDeskTop ? mobile.cardContentStyle : deskTop.cardContentStyle}>
        <Typography variant="h5" sx={!isDeskTop ? 
          {... mobile.typographyStyle,
            marginBottom:"1.5rem"
          }
          : deskTop.typographyStyle}>
          {text}
        </Typography>
        <Button onClick={() => {
          btnText === "open an account" ? navigate("accountGuide") : 
          btnText === 'open application portal' ? navigate("applicationPortal") :
          btnText === "signUp" ? navigate("/") : null
        }}
          sx={!isDeskTop ?     {... mobile.buttonStyle,
            marginBottom:"0.5rem"
          } : deskTop.buttonStyle}
        >
          {btnText}
        </Button>
        <Box border={"1px solid grey"} width={"95%"} alignSelf={"center"} marginBottom={"0.5rem"}></Box>
      </Box>
    </Box>
  </Grid>

}