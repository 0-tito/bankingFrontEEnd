import { Button } from "@mui/material"
import theme from "../../../store/themContext";
interface customizeHomeBtnType {
    children: React.ReactNode;
    isDeskTop : boolean;
}

const mobile = {
    color:theme.customStyles.text.dark,
    fontWeight: 'bold',
    borderRadius: '25px',
    px: 3,
    py: 1,
    boxShadow:theme.customStyles.card.boxShadow,
    '&:hover': {
        backgroundColor: theme.palette.customButton.main,
        transform: 'translateY(-2px)',
        boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
    },
    transition: 'all 0.3s ease'
}

const deskTop = {
    backgroundColor:theme.customStyles.button.primary.background,
    color:theme.customStyles.text.dark,
    fontWeight: 'bold',
    borderRadius: '25px',
    px: 4,
    py: 1.5,
    boxShadow:theme.customStyles.card.boxShadow,
    '&:hover': {
        backgroundColor: theme.palette.customButton.main,
        transform: 'translateY(-3px)',
        boxShadow: theme.customStyles.card.boxShadow,
    },
    transition: 'all 0.3s ease',
    fontSize: "1rem",
}
export default function CustomizeHomeBtn({ children, isDeskTop = true }: customizeHomeBtnType) {
    return <Button
        variant="contained"
        sx={!isDeskTop ? mobile : deskTop}
    >
        {children}
    </Button>
}