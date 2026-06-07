import { Typography, Box } from "@mui/material";
import theme from "../../../store/themContext";

interface headerTextType {
    isDeskTop: boolean;
}


const mobile = {
    logoContainerStyle: {
        width: '20%',
        display: 'flex',
        alignItems: 'center'
    },
    fdicLogoStyle: {
        fontWeight: 'bold',
        color: theme.customStyles.text.gradient,
        fontSize: '1.2rem',
        textShadow: theme.customStyles.card.boxShadow

    },
    textFieldContainerStyle: {
        width: '80%', pl: 1
    },
    fdicTextStyle: {
        color:theme.customStyles.text.white,
        fontWeight: 500,
    }
}


const deskTop = {
    fdicLogoStyle: {
        fontWeight: 'bold',
        color: theme.customStyles.text.gradient,
        fontSize: '1.8rem',
        mr: 3,
        textShadow:  theme.customStyles.card.boxShadow
    },
    fdicTextStyle: {
        color: theme.customStyles.text.white,
        fontWeight: 500,
        paddingRight: "2%"
    }
}



export default function HeaderText({ isDeskTop = true }: headerTextType) {
    return <>
        <Box sx={mobile.logoContainerStyle}>
            <Typography
                sx={!isDeskTop ? mobile.fdicLogoStyle : deskTop.fdicLogoStyle}
            >
                FDIC
            </Typography>
        </Box>
        <Box sx={mobile.textFieldContainerStyle}>
            <Typography variant="h5" sx={!isDeskTop ?
                {
                    color:theme.customStyles.text.white,
                    fontWeight: 500,
                    fontSize: { xs: "0.8rem", sm: "1.3rem", md: "2rem" }
                } : deskTop.fdicTextStyle}>
                FDIC-insured - Backed by the full faith of the U.S. government
            </Typography>
        </Box>
    </>
}
