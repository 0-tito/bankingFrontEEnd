import { Grid, Typography } from "@mui/material"
import theme from "../../../store/themContext"
interface UserNmaeType {
    name: string;
    isDeskTop: boolean;
}

const mobile = {
    fontWeight: 'bold',
    fontSize: '1.4rem',
    color: theme.customStyles.text.white,
    textShadow: theme.customStyles.card.boxShadow
}

const deskTop = {
                fontWeight: 'bold',
            fontSize: '2.5rem',
            color: theme.customStyles.text.white,
            textShadow: theme.customStyles.card.boxShadow
}

export default function UserName({ name, isDeskTop = true}: UserNmaeType) {
    return <Grid item xs={12} sx={{ height: '12%', display: 'flex', alignItems: 'center',}}>
        <Typography sx={!isDeskTop ? mobile : deskTop }>
            {`HELLO ${name}`}
        </Typography>
    </Grid>
}