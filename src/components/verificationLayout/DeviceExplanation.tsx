import { Typography } from "@mui/material";
import theme from "../../../store/themContext";
export default function DeviceExplanation(){
    return                 <Typography
                    textAlign="center"
                    variant="body1"
                    color="text.secondary"
                    sx={{
                        fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                        lineHeight: 1.6,
                        p: 2,
                        borderRadius: 2,
                        background: "rgba(0, 0, 0, 0.02)",
                         boxShadow: theme.customStyles.card.boxShadow,
                        fontStyle: "italic"
                    }}
                >
                    if this is your personal device, register it now. we won't need to contact you the next time you login
                </Typography>
}